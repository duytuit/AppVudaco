import moment from "moment"


export const getStartWeek = (time: string) => {
  const currentDate = new Date(time)
  let date = new Date(
    currentDate.setDate(currentDate.getDate() - currentDate.getDay() + 1),
  )
  return moment(date)
}
export const getEndWeek = (time: string) => {
  const currentDate = new Date(time)
  var firstDayOfWeek = new Date(currentDate.setDate(currentDate.getDate() - currentDate.getDay() + 1));
  let date = new Date(firstDayOfWeek.getFullYear(), firstDayOfWeek.getMonth(), firstDayOfWeek.getDate() + 6);
  return moment(date)
}
export const getNumberWeek = (start: string, end: string) => {
  var oneWeek = 7 * 24 * 60 * 60 * 1000;
  const time_start = new Date(start).getTime()
  const time_end = new Date(end).getTime()
  var numberOfWeeks = ((time_end - time_start) / oneWeek).toFixed(4)
  return Number(Number(numberOfWeeks).toFixed(0))
}
export const getFirstDayByMonth = (time: string) => {
  var currentDate = new Date(time);
  currentDate.setDate(1);
  var firstDayOfMonth = currentDate;
  return moment(firstDayOfMonth)
}
export const getEndDayByMonth = (time: string) => {
  var currentDate = new Date(time);
  currentDate.setMonth(currentDate.getMonth() + 1);
  currentDate.setDate(0);
  var lastDayOfMonth = currentDate;
  return moment(lastDayOfMonth)
}

export const getStartEndMonth = (date: string) => {
  let start = getFirstDayByMonth(date)
  let end = getEndDayByMonth(date)
  return {
    start, end
  }
}

export const formatDay = (date: string, init = "") => date ? moment(date).format('DD/MM/YYYY') : init
export const formatTime = (date: string, init = "") => date ? moment(date).format('HH:mm') : init
export const formatDateTime = (date: string, init = "") => date ? moment(date).format('DD/MM/YYYY HH:mm') : init
