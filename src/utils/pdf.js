import { jsPDF } from 'jspdf';
import {
  formatDateHeader,
  formatDateReadable,
  formatShootDayLabel,
  formatTime12h,
  formatTimestampTime,
} from './formatTime';
import { getTranslations } from './i18n';
import {
  getSceneCastDisplay,
  getSceneDescription,
  sortScenesChronologically,
} from './sortScenes';
import { PRODUCTION_HOUSE_NAME } from './storage';

let cachedFontBase64 = null;
let fontLoadPromise = null;
let cachedLogoBase64 = null;
let logoLoadPromise = null;

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function getMalayalamFontBase64() {
  if (cachedFontBase64) return cachedFontBase64;
  if (!fontLoadPromise) {
    fontLoadPromise = fetch('/fonts/NotoSansMalayalam.ttf')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load Malayalam font');
        return res.arrayBuffer();
      })
      .then((buf) => {
        cachedFontBase64 = arrayBufferToBase64(buf);
        return cachedFontBase64;
      });
  }
  return fontLoadPromise;
}

function containsMalayalam(callSheet) {
  const malayalamRegex = /[\u0D00-\u0D7F]/;
  const textFields = [
    callSheet.productionName,
    callSheet.shootDay,
    callSheet.shootingLocation,
    callSheet.directorName,
    callSheet.productionManagerName,
    ...(callSheet.scenes || []).flatMap((s) => [
      s.sceneNumber,
      s.description,
      s.descriptionMl,
    ]),
    ...(callSheet.cast || []).flatMap((c) => [c.actorName, c.characterName]),
  ];
  return textFields.some((val) => val && malayalamRegex.test(String(val)));
}

function getLogoBase64() {
  if (cachedLogoBase64) return Promise.resolve(cachedLogoBase64);
  if (!logoLoadPromise) {
    logoLoadPromise = fetch('/logo.jpg')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load logo');
        return res.arrayBuffer();
      })
      .then((buf) => {
        cachedLogoBase64 = arrayBufferToBase64(buf);
        return cachedLogoBase64;
      })
      .catch(() => null);
  }
  return logoLoadPromise;
}

export function preloadMalayalamFont(callSheet, lang) {
  getLogoBase64();
  if (lang === 'ml' || containsMalayalam(callSheet)) {
    getMalayalamFontBase64().catch(() => {});
  }
}

async function buildPdfDocument(callSheet, lang = 'en') {
  const t = getTranslations(lang);
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const needsMalayalamFont = lang === 'ml' || containsMalayalam(callSheet);

  let fontFamily = 'helvetica';
  if (needsMalayalamFont) {
    const fontBase64 = await getMalayalamFontBase64();
    doc.addFileToVFS('NotoSansMalayalam.ttf', fontBase64);
    doc.addFont('NotoSansMalayalam.ttf', 'NotoSansMalayalam', 'normal');
    doc.addFont('NotoSansMalayalam.ttf', 'NotoSansMalayalam', 'bold');
    fontFamily = 'NotoSansMalayalam';
  }

  const logoBase64 = await getLogoBase64();

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (neededHeight) => {
    if (y + neededHeight > pageHeight - 48) {
      doc.addPage();
      y = 48;
    }
  };

  const castList = [...(callSheet.cast || [])].sort(
    (a, b) => Number(a.castNumber) - Number(b.castNumber)
  );
  const sortedScenes = sortScenesChronologically(callSheet.scenes || []);

  // Official Production House Logo (top-right, 1:1 aspect ratio)
  const logoSize = 54;
  if (logoBase64) {
    doc.addImage(
      `data:image/jpeg;base64,${logoBase64}`,
      'JPEG',
      pageWidth - margin - logoSize,
      40,
      logoSize,
      logoSize
    );
  }

  // 1. Production and Shooting Information
  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(10);
  doc.setTextColor(180, 125, 0);
  doc.text(
    (callSheet.productionName || PRODUCTION_HOUSE_NAME).toUpperCase(),
    margin,
    y
  );
  y += 24;

  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(t.dailyCallSheetHeading, margin, y);
  y += 20;

  const shootDayLabel = formatShootDayLabel(callSheet.shootDay, lang);
  if (shootDayLabel) {
    doc.setFont(fontFamily, 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(15, 23, 42);
    doc.text(shootDayLabel, margin, y);
    y += 18;
  }

  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(formatDateHeader(callSheet.shootDate, lang), margin, y);
  y = Math.max(y + 12, 40 + logoSize + 10);

  doc.setDrawColor(245, 197, 24);
  doc.setLineWidth(2);
  doc.line(margin, y, pageWidth - margin, y);
  y += 16;

  // Shoot Information Box (2 rows x 3 cols)
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 112, 4, 4, 'FD');

  const colWidth = contentWidth / 3;
  const infoItems = [
    { label: t.metaGeneralCrewCall, value: formatTime12h(callSheet.generalCrewCall) },
    { label: t.metaShootingCall, value: formatTime12h(callSheet.shootingCall) },
    { label: t.metaEstimatedWrap, value: formatTime12h(callSheet.estimatedWrap) },
    { label: t.metaLocation, value: callSheet.shootingLocation || '—' },
    { label: t.metaDirector, value: callSheet.directorName || '—' },
    {
      label: t.metaProductionManager,
      value: callSheet.productionManagerName || '—',
    },
  ];

  infoItems.forEach((item, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = margin + 12 + col * colWidth;
    const itemY = y + 20 + row * 50;

    doc.setFont(fontFamily, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    const labelLines = doc.splitTextToSize(item.label, colWidth - 18);
    doc.text(labelLines[0] || '', x, itemY);

    doc.setFont(fontFamily, 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const wrapped = doc.splitTextToSize(item.value, colWidth - 18);
    doc.text(wrapped[0] || '—', x, itemY + 16);
  });

  y += 134;

  // 2. Scene Schedule
  ensureSpace(64);
  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text(t.previewSceneSchedule, margin, y);
  y += 10;

  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(t.sceneColTime, margin + 10, y + 16);
  doc.text(t.sceneColScene, margin + 82, y + 16);
  doc.text(t.sceneColDescription, margin + 142, y + 16);
  doc.text(t.sceneColCast, pageWidth - margin - 62, y + 16);
  y += 24;

  sortedScenes.forEach((scene, idx) => {
    const descLines = doc.splitTextToSize(
      getSceneDescription(scene, lang),
      contentWidth - 220
    );
    const rowHeight = Math.max(26, descLines.length * 14 + 12);
    ensureSpace(rowHeight);

    if (idx % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y, contentWidth, rowHeight, 'F');
    }

    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y + rowHeight, pageWidth - margin, y + rowHeight);

    doc.setFont(fontFamily, 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(formatTime12h(scene.shootingTime), margin + 10, y + 17);
    doc.text(String(scene.sceneNumber || ''), margin + 82, y + 17);

    doc.setFont(fontFamily, 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(descLines, margin + 142, y + 17);

    doc.setFont(fontFamily, 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(
      getSceneCastDisplay(scene, castList),
      pageWidth - margin - 62,
      y + 17
    );

    y += rowHeight;
  });

  y += 26;

  // 3. Cast Number Reference
  ensureSpace(54);
  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text(t.previewCastReference, margin, y);
  y += 16;

  castList.forEach((member) => {
    ensureSpace(18);
    doc.setFont(fontFamily, 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(
      `${member.castNumber} – ${member.actorName} (${member.characterName})`,
      margin + 4,
      y
    );
    y += 16;
  });

  y += 16;

  // 4. Cast Call Times
  ensureSpace(64);
  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text(t.previewCastCallTimes, margin, y);
  y += 10;

  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(t.castColNo, margin + 10, y + 16);
  doc.text(t.castColActor, margin + 45, y + 16);
  doc.text(t.castColCharacter, margin + 175, y + 16);
  doc.text(t.castColCall, margin + 295, y + 16);
  doc.text(t.castColMakeup, margin + 365, y + 16);
  doc.text(t.castColOnSet, margin + 435, y + 16);
  y += 24;

  castList.forEach((member, idx) => {
    const rowHeight = 26;
    ensureSpace(rowHeight);

    if (idx % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y, contentWidth, rowHeight, 'F');
    }

    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y + rowHeight, pageWidth - margin, y + rowHeight);

    doc.setFont(fontFamily, 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(String(member.castNumber), margin + 10, y + 17);

    const actorText = doc.splitTextToSize(member.actorName || '', 120);
    doc.text(actorText[0] || '', margin + 45, y + 17);

    doc.setFont(fontFamily, 'normal');
    doc.setTextColor(51, 65, 85);
    const charText = doc.splitTextToSize(member.characterName || '', 110);
    doc.text(charText[0] || '', margin + 175, y + 17);

    doc.setFont(fontFamily, 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(formatTime12h(member.callTime), margin + 295, y + 17);

    doc.setFont(fontFamily, 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(formatTime12h(member.makeupTime), margin + 365, y + 17);
    doc.text(formatTime12h(member.onSetTime), margin + 435, y + 17);

    y += rowHeight;
  });

  // Footer
  if (callSheet.lastSavedAt) {
    ensureSpace(32);
    y += 20;
    doc.setFont(fontFamily, 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `${t.lastUpdatedPrefix} ${formatTimestampTime(callSheet.lastSavedAt, lang)}`,
      margin,
      y
    );
  }

  return doc;
}

function getPdfFilename(callSheet) {
  const datePart = callSheet.shootDate || 'draft';
  return `call-sheet-${datePart}.pdf`;
}

export async function downloadCallSheetPdf(callSheet, lang = 'en') {
  const doc = await buildPdfDocument(callSheet, lang);
  doc.save(getPdfFilename(callSheet));
}

export async function shareCallSheetPdf(callSheet, lang = 'en') {
  const doc = await buildPdfDocument(callSheet, lang);
  const filename = getPdfFilename(callSheet);
  const blob = doc.output('blob');
  const file = new File([blob], filename, { type: 'application/pdf' });

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function' &&
    typeof navigator.share === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: `Call Sheet - ${formatDateReadable(callSheet.shootDate, lang)}`,
        text: `Call sheet for ${callSheet.shootingLocation || 'shoot'} on ${formatDateReadable(callSheet.shootDate, lang)}.`,
        files: [file],
      });
      return { shared: true, fallbackDownloaded: false };
    } catch (error) {
      if (error && error.name === 'AbortError') {
        return { shared: false, cancelled: true, fallbackDownloaded: false };
      }
      doc.save(filename);
      return { shared: false, fallbackDownloaded: true };
    }
  }

  doc.save(filename);
  return { shared: false, fallbackDownloaded: true };
}
