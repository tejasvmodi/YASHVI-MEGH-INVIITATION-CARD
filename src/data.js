// All the wording and dates live here. Edit this file to change the invitation.

export const couple = { first: 'Yashvi', second: 'Megh' }

export const venue = {
  name: 'Navrang Park, Deesa',
  short: 'Navrang Park',
  address: '14, Navrang Park, Nr. SCW High School, Deesa',
  lines: ['14, Navrang Park,', 'Nr. SCW High School,', 'Deesa'],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Navrang+Park+Near+SCW+High+School+Deesa',
}

export const dateLine = '27th, 28th & 29th Jan'
export const dateLineLong = '27th, 28th & 29th Jan 2027'

// start / end use Google Calendar format. All-day events end on the next day.
export const events = [
  { id: 'mehndi', day: '27th', month: 'Jan 2027', title: 'Mehndi',
    blurb: 'Join us for a colourful day of mehendi, laughter and music.',
    when: '27th', short: '27 Jan', start: '20270127', end: '20270128' },
  { id: 'ganesh', day: '28th', month: 'Jan 2027', title: 'Ganesh',
    blurb: 'We begin the celebrations with the blessings of Lord Ganesh.',
    when: '28th', short: '28 Jan', start: '20270128', end: '20270129' },
  { id: 'haldi', day: '28th', month: 'Jan 2027', title: 'Haldi',
    blurb: 'An evening of turmeric, music and plenty of fun.',
    when: '28th, night 7:00 pm', short: '28 Jan, 7:00 pm',
    start: '20270128T190000', end: '20270128T220000', timed: true },
  { id: 'hast-melap', day: '29th', month: 'Jan 2027', title: 'Hast Melap',
    blurb: 'The sacred joining of hands, as two families become one.',
    when: '29th', short: '29 Jan', start: '20270129', end: '20270130' },
]

export function calendarLink(ev) {
  const q = {
    action: 'TEMPLATE',
    text: `${couple.first} & ${couple.second}'s ${ev.title}`,
    dates: `${ev.start}/${ev.end}`,
    location: venue.address,
    details: `${ev.title} celebration of ${couple.first} and ${couple.second}`,
  }
  if (ev.timed) q.ctz = 'Asia/Kolkata'
  return 'https://calendar.google.com/calendar/render?' +
    Object.entries(q).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')
}

export const blessings = [
  { text: 'Come with family, bring your smiles, and celebrate with us.', by: 'Hum aapka intezaar karenge' },
  { text: 'Every blessing, every laugh and every dance will make these days unforgettable.', by: `${couple.first} & ${couple.second}` },
]
