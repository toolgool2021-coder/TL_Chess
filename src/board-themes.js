export const BOARD_THEMES = [
  ['lavender','Лаванда','#e0dced','#81799e'],
  ['wood','Орех','#ead3ac','#99704c'],
  ['forest','Лес','#e2e8c9','#648168'],
  ['ocean','Океан','#d5e6ef','#527b99'],
  ['sand','Песок','#f0dfbe','#b49164'],
  ['slate','Сланец','#d9dfe4','#697887'],
  ['rose','Роза','#eed9df','#a17589'],
  ['mint','Мята','#d9eee3','#659889'],
  ['cherry','Вишня','#efd5c8','#a35d59'],
  ['ice','Лёд','#dbeaf0','#7499ad'],
  ['olive','Олива','#e6e3bd','#818854'],
  ['coffee','Кофе','#e4cdb5','#86634f'],
  ['indigo','Индиго','#d9def2','#626eaa'],
  ['pearl','Жемчуг','#ece8e0','#8a8581'],
  ['plum','Слива','#e6d5e6','#916b96'],
  ['copper','Медь','#f0d8bc','#ad7354']
].map(([id,name,light,dark])=>({id,name,light,dark}));
export function boardTheme(id) {
  return BOARD_THEMES.find(theme=>theme.id===id) || BOARD_THEMES[0];
}
export function applyBoardTheme(element,id) {
  const theme=boardTheme(id);
  element.style.setProperty('--light',theme.light);
  element.style.setProperty('--dark',theme.dark);
  return theme;
}
