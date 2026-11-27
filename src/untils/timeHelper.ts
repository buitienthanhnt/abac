export const localDateNow = () => {
  const date = new Date();
  /**
   * get function using local date-time
   */
  return date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate();
}

export const timeNow = () => {
  const date = new Date();
  return date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate() + ' ' + date.getHours() + ':' + date.getMinutes() + ':' + date.getSeconds();
  // return date.toLocaleDateString();
  // return date.toLocaleString();
  // return date.toLocaleTimeString();
}