export function formatTime12h(time24) {
  if (!time24 || !time24.includes(':')) return '—';

  const [hoursStr, minutesStr] = time24.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) return time24;

  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${displayHour}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function formatDateReadable(dateStr, lang = 'en') {
  if (!dateStr) return '—';

  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;

  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString(lang === 'ml' ? 'ml-IN' : 'en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateHeader(dateStr, lang = 'en') {
  if (!dateStr) return '—';

  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return lang === 'ml' ? dateStr : dateStr.toUpperCase();
  }

  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  const formatted = date.toLocaleDateString(lang === 'ml' ? 'ml-IN' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return lang === 'ml' ? formatted : formatted.toUpperCase();
}

export function formatShootDayLabel(shootDay, lang = 'en') {
  const trimmed = String(shootDay || '').trim();
  if (!trimmed) return '';

  if (lang === 'ml') {
    const numMatch = trimmed.match(/\d+/);
    if (numMatch && (/^\d+$/.test(trimmed) || /^(shoot\s*)?day\s*\d+$/i.test(trimmed))) {
      return `ഷൂട്ടിംഗ് ദിവസം ${numMatch[0].padStart(2, '0')}`;
    }
    return trimmed;
  }

  const upper = trimmed.toUpperCase();
  if (upper.startsWith('SHOOT DAY')) {
    return upper;
  }
  if (upper.startsWith('DAY')) {
    return `SHOOT ${upper}`;
  }
  if (/^\d+$/.test(trimmed)) {
    return `SHOOT DAY ${trimmed.padStart(2, '0')}`;
  }
  return upper;
}

export function formatTimestampTime(isoString, lang = 'en') {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';

  return date.toLocaleTimeString(lang === 'ml' ? 'ml-IN' : 'en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}
