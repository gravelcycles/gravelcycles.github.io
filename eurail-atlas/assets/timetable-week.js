// The timetable week of a route-finder delivery, and "today" mapped into it
// (owner, 3 Dec 2026: the public site stays on its served week for the
// foreseeable future). Everything comes from the delivery's own dates: no
// week, date or weekday is written here. Pure functions; the panel
// (route-finder.js) and the Node tests share them.
//
// dates: the delivery's ISO dates (index.binding.dates), consecutive days.

const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const WEEKDAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const parts=iso=>{const d=new Date(iso+'T12:00:00Z');return{day:d.getUTCDate(),month:MONTHS[d.getUTCMonth()],year:d.getUTCFullYear(),weekday:d.getUTCDay()};};

// "6–12 Dec 2026", "29 Nov – 5 Dec 2026", "28 Dec 2026 – 3 Jan 2027".
export function weekLabel(dates){
  if(!dates||!dates.length)return'';
  const a=parts(dates[0]),b=parts(dates[dates.length-1]);
  if(dates.length===1)return`${a.day} ${a.month} ${a.year}`;
  if(a.year!==b.year)return`${a.day} ${a.month} ${a.year} – ${b.day} ${b.month} ${b.year}`;
  if(a.month!==b.month)return`${a.day} ${a.month} – ${b.day} ${b.month} ${b.year}`;
  return`${a.day}–${b.day} ${b.month} ${b.year}`;
}

// A date (ISO) inside the week: its own index. Outside: the same weekday in the
// week; if the week lacks that weekday (a short delivery), the nearest end of
// the week. -> {index, mapped (false when the date is in the week), before
// (the date is before the week), after}.
export function dateInWeek(dates,iso){
  if(!dates||!dates.length)return{index:-1,mapped:false,before:false,after:false};
  const exact=dates.indexOf(iso);if(exact>=0)return{index:exact,mapped:false,before:false,after:false};
  const before=iso<dates[0],after=iso>dates[dates.length-1],weekday=parts(iso).weekday;
  let index=dates.findIndex(d=>parts(d).weekday===weekday);
  if(index<0)index=before?0:dates.length-1;
  return{index,mapped:true,before,after};
}

// The shared-clock date and minute of an instant (ms), the delivery's clock
// offset applied (index.clock.offsetMinutes), mapped into the week.
export function nowInWeek(dates,offsetMinutes,ms){
  const minutes=ms/60000+(offsetMinutes||0),iso=new Date(Math.floor(minutes)*60000).toISOString().slice(0,10);
  return{...dateInWeek(dates,iso),iso,minute:Math.floor((minutes%1440+1440)%1440)};
}

// The panel's line about the week: always the week; when today is outside
// it, that searches use the same weekday inside it.
export function weekNotice(dates,now){
  const label=weekLabel(dates);if(!label)return'';
  let text=`Timetable week ${label}. Times are local to each station.`;
  if(now&&now.mapped){const t=parts(now.iso);text+=` Today, ${WEEKDAYS[t.weekday]} ${t.day} ${t.month} ${t.year}, is ${now.before?'before':'after'} this week: searches use the same weekday inside it.`;}
  return text;
}
