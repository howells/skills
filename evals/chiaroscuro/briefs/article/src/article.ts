import line from "./images/line.jpg";
import viaduct from "./images/viaduct.jpg";

export const publication = { name: "Branch Line", issue: "Winter 2026", sections: ["Latest", "Issues", "Map"] };

export const article = {
  title: "The last train to Harrow Fell, and the people who refused to let it be the last",
  summary: "A nine-mile line was closed in 1966. Sixty years on, four retired fitters and a schoolteacher run it twice a day.",
  writer: "Ines Calloway",
  photographer: "Kholodnitskiy Maksim",
  publishedOn: "2026-12-04",
  minutesToRead: 6,
  /** 1800 by 1200. */
  photo: { src: line, alt: "A single railway line curving away between a field and a wood", caption: "The line south of Fell Foot, relaid by hand between 1998 and 2003." },
  next: { title: "How to read a signal box", href: "/how-to-read-a-signal-box" },
};

/** Straight from the CMS. Any article can use any of these elements. */
export const html = `
<p>At twenty past six on a January morning there are five people on the platform at Fell Foot, and four of them work here. The fifth is a boy called Rowan, who is nine, and who has come every Saturday since he was six. Nobody has ever asked him to help. He sweeps the snow off the edge of the platform with a broom taller than he is, and the driver, Maud Pellow, waits until he has finished before she takes the brake off.</p>
<p>&ldquo;We leave at half past,&rdquo; she says. &ldquo;If he&rsquo;s still sweeping, we leave at twenty-five to.&rdquo;</p>
<h2>A line nobody needed</h2>
<p>The Harrow Fell branch opened in 1871 to carry slate, and by 1930 the slate had gone. What was left was a service of three trains a day for farms, a school and a chapel. In 1963 it carried <strong>eleven passengers a day</strong> on average. The closure notice, when it came, was a single sheet pinned inside the waiting room.<sup><a href="#note-1" id="ref-1">1</a></sup></p>
<blockquote><p>They took the track up in a fortnight. It had taken four years to put down. I remember thinking that was the wrong way round.</p><cite>Arthur Pellow, signalman, 1949 to 1966</cite></blockquote>
<p>Arthur kept the signal lamps in his shed. His daughter Maud was four when the line closed. She became a fitter at a bus garage in Carlisle, and in 1997 she and three colleagues from the garage bought the first half mile of empty trackbed for <em>rather less than the price of a second-hand bus</em>.</p>
<figure><img src="${viaduct}" width="1600" height="1067" alt="Railway tracks crossing a bridge towards wooded hills"><figcaption>Sleepers on the viaduct came from a quarry line in Wales and were carried across on a garden trolley.</figcaption></figure>
<h2>Nine miles by hand</h2>
<p>Rebuilding took six years. None of them had laid track before. They learned from a 1938 manual, from two men in their eighties who came to watch and could not stop themselves from joining in, and from getting it wrong.</p>
<h3>What they had to find</h3>
<ul><li>19,000 sleepers, of which about 7,000 were given to them</li><li>Rail for nine miles, most of it from a closed steelworks</li><li>Two carriages, one of which had been a holiday cottage</li><li>A schoolteacher, Denny Marsh, who could fill in forms</li></ul>
<h3>What they did first</h3>
<ol><li>Cleared the trackbed as far as the viaduct, which took two winters.</li><li>Had the viaduct inspected, which took one afternoon and cost more than the trackbed.</li><li>Laid the first hundred yards, took it up, and laid it again.</li></ol>
<p>Marsh applied for a light railway order in 1999. The file is four inches thick. She still has the reply, and the address she had to send the final drawings to, which she can recite: <a href="https://records.branchline.example/orders/1999/harrow-fell-light-railway/final-drawings-and-correspondence">records.branchline.example/orders/1999/harrow-fell-light-railway/final-drawings-and-correspondence</a>.</p>
<h2>The timetable</h2>
<p>There are two trains a day, and there always have been since the line reopened. The second one exists because the first one has to come back.</p>
<table><thead><tr><th>Station</th><th>Miles</th><th>Morning</th><th>Afternoon</th></tr></thead><tbody><tr><td>Fell Foot</td><td>0</td><td>06:30</td><td>16:05</td></tr><tr><td>Slate Halt</td><td>2.5</td><td>06:41</td><td>15:52</td></tr><tr><td>Chapel Beck</td><td>5.75</td><td>06:58</td><td>15:36</td></tr><tr><td>Harrow Fell</td><td>9</td><td>07:15</td><td>15:20</td></tr></tbody></table>
<p>Last year the line carried 14,212 people. Most were visitors. Around forty were not: they were going to work, or to school, or to see a sister at Chapel Beck, and for them it is simply the train.</p>
<hr>
<p>At Harrow Fell the engine runs round the carriages and there is time for tea. Rowan has a cup of his own on the hook by the urn, with his name on it in enamel paint. He looked at the station clock, then at his watch, then wrote something in a notebook.</p>
<p>I asked him what it said. He showed me. It was the date, and the time, and three words: <em>It was on time.</em></p>
<section><h2>Notes</h2><ol><li id="note-1">The notice is now in the county archive. It gives the wrong year. <a href="#ref-1">Back to the text</a></li></ol></section>
`;
