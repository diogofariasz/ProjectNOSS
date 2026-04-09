export function calculateAge(dataStr: string) {
  const [day, month, year] = dataStr.split('/').map(Number)
  const birthDate = new Date(year, month - 1, day)
  const today = new Date()

  let age = today.getFullYear() - birthDate.getFullYear()
  const m = today.getMonth() - birthDate.getMonth()

  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }

  return age
}

export function relativeTime(data: Date | string): string {
  const agora = new Date();
  const alvo = new Date(data);

  const diffMs = alvo.getTime() - agora.getTime();
  const diffDias = Math.round(diffMs / (1000 * 60 * 60 * 24));

  const rtf = new Intl.RelativeTimeFormat('pt-BR', {
    numeric: 'always'
  });

  return rtf.format(diffDias, 'day');
}
