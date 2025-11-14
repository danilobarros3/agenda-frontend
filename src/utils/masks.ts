export function formatDate(date: string) {
  const dateOnly = date.split('T')[0];
  const [year, month, day] = dateOnly.split('-');
  
  return new Date(parseInt(year), parseInt(month) - 1, parseInt(day)).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatDateTime(date: string) {
  const dateObj = new Date(date);
  const dateOnly = date.split('T')[0];
  const [year, month, day] = dateOnly.split('-');
  const dateFormatted = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  
  const weekdays = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  
  const weekday = weekdays[dateFormatted.getDay()];
  const dayFormatted = day.padStart(2, '0');
  const monthFormatted = month.padStart(2, '0');
  const yearFormatted = year;
  
  const hours = dateObj.getHours().toString().padStart(2, '0');
  const minutes = dateObj.getMinutes().toString().padStart(2, '0');
  
  return `${weekday}, ${dayFormatted}/${monthFormatted}/${yearFormatted} às ${hours}:${minutes}`;
}

export function formatDateLong(date: string) {
  const dateOnly = date.split('T')[0];
  const [year, month, day] = dateOnly.split('-');
  const dateFormatted = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  
  const weekdays = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  
  const weekday = weekdays[dateFormatted.getDay()];
  const dayFormatted = day.padStart(2, '0');
  const monthName = months[parseInt(month) - 1];
  const yearFormatted = year;
  
  return `${weekday}, ${dayFormatted} de ${monthName} de ${yearFormatted}`;
}

export function formatMonthYear(date: Date) {
  const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  
  return `${month} ${year}`;
} 

export function convertToLocalDateTime(dateTimeString: string): string {
  const date = new Date(dateTimeString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};