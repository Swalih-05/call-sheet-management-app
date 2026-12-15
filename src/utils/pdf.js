import { jsPDF } from 'jspdf';
import {
  formatDateHeader,
  formatDateReadable,
  formatShootDayLabel,
  formatTime12h,
  formatTimestampTime,
} from './formatTime';
import { getSceneCastDisplay, sortScenesChronologically } from './sortScenes';
import { PRODUCTION_HOUSE_NAME } from './storage';

function buildPdfDocument(callSheet) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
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

  // 1. Production and Shooting Information
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(79, 70, 229);
  doc.text(
    (callSheet.productionName || PRODUCTION_HOUSE_NAME).toUpperCase(),
    margin,
    y
  );
  y += 22;

  doc.setFontSize(22);
  doc.setTextColor(15, 23, 42);
  doc.text('DAILY CALL SHEET', margin, y);
  y += 18;

  const shootDayLabel = formatShootDayLabel(callSheet.shootDay);
  if (shootDayLabel) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text(shootDayLabel, margin, y);
    y += 16;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(formatDateHeader(callSheet.shootDate), margin, y);
  y += 12;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(1);
  doc.line(margin, y, pageWidth - margin, y);
  y += 16;

  // Shoot Information Box (2 rows x 3 cols)
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 102, 4, 4, 'FD');

  const colWidth = contentWidth / 3;
  const infoItems = [
    { label: 'GENERAL CREW CALL', value: formatTime12h(callSheet.generalCrewCall) },
    { label: 'SHOOTING CALL', value: formatTime12h(callSheet.shootingCall) },
    { label: 'ESTIMATED WRAP', value: formatTime12h(callSheet.estimatedWrap) },
    { label: 'LOCATION', value: callSheet.shootingLocation || '—' },
    { label: 'DIRECTOR', value: callSheet.directorName || '—' },
    { label: 'PRODUCTION MANAGER', value: callSheet.productionManagerName || '—' },
  ];

  infoItems.forEach((item, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = margin + 12 + col * colWidth;
    const itemY = y + 20 + row * 46;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(item.label, x, itemY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    const wrapped = doc.splitTextToSize(item.value, colWidth - 18);
    doc.text(wrapped[0] || '—', x, itemY + 15);
  });

  y += 124;

  // 2. Scene Schedule
  ensureSpace(64);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('SCENE SCHEDULE', margin, y);
  y += 10;

  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text('TIME', margin + 10, y + 16);
  doc.text('SCENE', margin + 82, y + 16);
  doc.text('DESCRIPTION', margin + 142, y + 16);
  doc.text('CAST', pageWidth - margin - 52, y + 16);
  y += 24;

  sortedScenes.forEach((scene, idx) => {
    const descLines = doc.splitTextToSize(scene.description || '', contentWidth - 215);
    const rowHeight = Math.max(26, descLines.length * 14 + 12);
    ensureSpace(rowHeight);

    if (idx % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y, contentWidth, rowHeight, 'F');
    }

    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y + rowHeight, pageWidth - margin, y + rowHeight);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(formatTime12h(scene.shootingTime), margin + 10, y + 17);

    doc.text(String(scene.sceneNumber || ''), margin + 82, y + 17);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(descLines, margin + 142, y + 17);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(getSceneCastDisplay(scene, castList), pageWidth - margin - 52, y + 17);

    y += rowHeight;
  });

  y += 26;

  // 3. Cast Number Reference
  ensureSpace(54);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('CAST NUMBER REFERENCE', margin, y);
  y += 16;

  castList.forEach((member) => {
    ensureSpace(18);
    doc.setFont('helvetica', 'normal');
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
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('CAST CALL TIMES', margin, y);
  y += 10;

  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text('NO.', margin + 10, y + 16);
  doc.text('ACTOR', margin + 45, y + 16);
  doc.text('CHARACTER', margin + 175, y + 16);
  doc.text('CALL', margin + 295, y + 16);
  doc.text('MAKEUP', margin + 365, y + 16);
  doc.text('ON SET', margin + 435, y + 16);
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

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(String(member.castNumber), margin + 10, y + 17);

    const actorText = doc.splitTextToSize(member.actorName || '', 120);
    doc.text(actorText[0] || '', margin + 45, y + 17);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const charText = doc.splitTextToSize(member.characterName || '', 110);
    doc.text(charText[0] || '', margin + 175, y + 17);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(formatTime12h(member.callTime), margin + 295, y + 17);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(formatTime12h(member.makeupTime), margin + 365, y + 17);
    doc.text(formatTime12h(member.onSetTime), margin + 435, y + 17);

    y += rowHeight;
  });

  // Footer
  if (callSheet.lastSavedAt) {
    ensureSpace(32);
    y += 20;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Last updated: ${formatTimestampTime(callSheet.lastSavedAt)}`,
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

export function downloadCallSheetPdf(callSheet) {
  const doc = buildPdfDocument(callSheet);
  doc.save(getPdfFilename(callSheet));
}

export async function shareCallSheetPdf(callSheet) {
  const doc = buildPdfDocument(callSheet);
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
        title: `Call Sheet - ${formatDateReadable(callSheet.shootDate)}`,
        text: `Call sheet for ${callSheet.shootingLocation || 'shoot'} on ${formatDateReadable(callSheet.shootDate)}.`,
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
