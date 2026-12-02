// Hand-written DIY guides published at /guides/<slug>/ by build-spec-pages.mjs.
// Keep these accurate and general — never invent a car-specific number here.

export const GUIDES = [
  {
    slug: "how-to-torque-lug-nuts",
    title: "How to Torque Lug Nuts the Right Way",
    description: "Why lug nut torque matters, the star pattern, when to re-check, and the mistakes that warp rotors and snap studs.",
    minutes: 5,
    body: `
<p>Lug nuts hold the wheel against the hub with clamping force. Too little and the wheel can work loose. Too much and you stretch studs, warp brake rotors, and make the nuts miserable to remove on the side of the road. The number in your owner's manual exists for a reason, and hitting it takes about two extra minutes.</p>

<h2>What you need</h2>
<ul>
<li>A click-type or digital torque wrench that covers your spec (most cars land between 75 and 140 ft-lbs, trucks can be higher)</li>
<li>The correct socket — a thin-wall impact socket is ideal if you have alloy wheels with tight lug holes</li>
<li>Your car's lug nut spec — look it up on its <a href="/specs/">Wrenched spec page</a> or in the owner's manual</li>
</ul>

<h2>Step by step</h2>
<ol>
<li><strong>Clean the threads.</strong> Wipe off dirt and rust. Unless your manufacturer says otherwise, torque specs assume clean, dry threads — don't add oil or anti-seize, which can push actual clamping force far past the spec.</li>
<li><strong>Seat the wheel.</strong> Make sure the wheel sits flat against the hub with no gap, especially on hub-centric wheels.</li>
<li><strong>Snug every nut by hand,</strong> then lightly with a hand wrench, while the car is still in the air.</li>
<li><strong>Lower the car</strong> until the tire carries weight so the wheel doesn't spin.</li>
<li><strong>Torque in a star (criss-cross) pattern.</strong> On a 5-lug wheel, skip one nut each time. Go around once at about half the spec, then a second time at full spec. This pulls the wheel down evenly.</li>
<li><strong>Stop at the click.</strong> One click is done. Pulling past it adds torque you didn't measure.</li>
</ol>

<h2>Re-check after 50–100 miles</h2>
<p>Wheels can settle, especially new or freshly painted ones and aluminum wheels. Many shops and tire makers recommend re-torquing after the first 50 to 100 miles. It's quick and it's free insurance.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Running them on with an impact gun.</strong> An impact can easily double the spec. It's fine for removal or for spinning nuts on, but finish with a torque wrench. Torque-limiting extensions ("torque sticks") help but aren't a replacement for a final check.</li>
<li><strong>Using the torque wrench to break nuts loose.</strong> That can knock it out of calibration. Use a breaker bar for removal.</li>
<li><strong>Going around in a circle</strong> instead of a star pattern, which can cock the wheel and contribute to rotor runout.</li>
<li><strong>Mixing up lug nut seats.</strong> Conical, ball, and flat seats aren't interchangeable. Aftermarket wheels often need different nuts than factory ones.</li>
</ul>
`,
  },
  {
    slug: "how-to-use-a-torque-wrench",
    title: "How to Use a Torque Wrench (and Keep It Accurate)",
    description: "Setting a click-type torque wrench, where to hold it, extensions, storage, and when it needs calibration.",
    minutes: 5,
    body: `
<p>A torque wrench is a measuring tool that happens to turn bolts. Treat it like one and it'll stay accurate for years.</p>

<h2>Types</h2>
<ul>
<li><strong>Click type</strong> — the most common. You set the value and it clicks (and gives slightly) when you reach it.</li>
<li><strong>Beam type</strong> — a pointer moves along a scale. Cheap, simple, and never needs to be "reset," but you have to read it square-on while pulling.</li>
<li><strong>Digital</strong> — beeps or vibrates at the target and often reads in several units. Some can also measure angle.</li>
</ul>
<p>Size matters. Most wrenches are most accurate in the middle of their range, so a 3/8" drive wrench for engine bolts and a 1/2" drive for lug nuts and suspension is a common pairing.</p>

<h2>Using a click wrench</h2>
<ol>
<li>Unlock the handle, turn it until the scale reads your spec, and lock it again.</li>
<li>Check the units. Many wrenches read ft-lbs on one scale and N·m on another. In-lbs are a completely different (smaller) unit — see our <a href="/guides/torque-units-explained/">torque units guide</a>.</li>
<li>Hold the handle at its marked grip, not further up the shaft, and pull smoothly at a right angle to the wrench.</li>
<li>Stop as soon as it clicks. Don't jerk it, and don't keep pulling after the click.</li>
</ol>

<h2>Extensions and adapters</h2>
<p>A straight extension in line with the drive doesn't change the reading. Crowfoot wrenches and adapters that lengthen the wrench do change it, and you'd need to correct for that. When in doubt, keep everything in line with the drive.</p>

<h2>Storage and calibration</h2>
<ul>
<li>Store a click wrench at its lowest setting so the internal spring isn't left compressed.</li>
<li>Never use it to loosen bolts or as a breaker bar.</li>
<li>Don't drop it. If you do, have it checked.</li>
<li>Many manufacturers suggest calibration about once a year, or after roughly 5,000 cycles, for regular use. Occasional DIY use can stretch that, but a wrench that's decades old and has never been checked shouldn't be trusted on anything critical.</li>
</ul>
`,
  },
  {
    slug: "torque-units-explained",
    title: "Torque Units Explained: ft-lbs, in-lbs, and N·m",
    description: "How to convert between foot-pounds, inch-pounds, and newton-meters, plus torque-to-yield and torque-angle specs.",
    minutes: 4,
    body: `
<p>Torque specs show up in three units, and mixing them up is one of the easiest ways to strip a thread or snap a bolt.</p>

<h2>The conversions</h2>
<table>
<thead><tr><th>From</th><th>To</th><th>Multiply by</th></tr></thead>
<tbody>
<tr><td>ft-lbs</td><td>N·m</td><td>1.356</td></tr>
<tr><td>N·m</td><td>ft-lbs</td><td>0.738</td></tr>
<tr><td>ft-lbs</td><td>in-lbs</td><td>12</td></tr>
<tr><td>in-lbs</td><td>ft-lbs</td><td>÷ 12</td></tr>
<tr><td>N·m</td><td>in-lbs</td><td>8.851</td></tr>
</tbody>
</table>
<p>Quick examples: 80 ft-lbs ≈ 108 N·m. 100 N·m ≈ 74 ft-lbs. 90 in-lbs = 7.5 ft-lbs.</p>

<h2>Why in-lbs is the dangerous one</h2>
<p>Small fasteners — valve cover bolts, oil pan bolts, sensors, interior trim — are often specified in in-lbs. If you read "90 in-lbs" and set your wrench to 90 ft-lbs, you've applied twelve times the spec. That's how oil pan threads get pulled out of aluminum. Small specs usually call for a small 1/4" drive wrench that reads in in-lbs directly.</p>

<h2>Torque-to-yield and angle specs</h2>
<p>Some critical bolts — cylinder heads, connecting rods, some suspension and axle bolts — use a two-part spec like "30 N·m + 90°." You torque to the first value, then turn a further set angle, often with an angle gauge. Many of these are <strong>torque-to-yield</strong> bolts that stretch permanently when installed and are meant to be replaced, not reused. If a service manual says to replace a bolt, replace it.</p>

<h2>Dry vs. lubricated</h2>
<p>Most specs assume clean, dry threads unless the manual says to oil them or use thread locker. Lubricant reduces friction, so the same torque reading produces more clamping force. Follow the spec as written, including any note about lubricating the threads.</p>
`,
  },
  {
    slug: "how-often-to-change-oil",
    title: "How Often Should You Change Your Oil?",
    description: "Oil change intervals for modern cars, synthetic vs. conventional, oil life monitors, and what counts as severe driving.",
    minutes: 5,
    body: `
<p>The old 3,000-mile rule is mostly gone. Many modern cars running full synthetic oil list intervals from 5,000 to 10,000 miles, and some go further. But the right answer for your car depends on its engine and how you drive it.</p>

<h2>Start with the owner's manual</h2>
<p>Your manual lists an interval in miles and months — whichever comes first. Oil breaks down with time and heat cycles even if you barely drive, so the month limit matters for low-mileage cars.</p>

<h2>Oil life monitors</h2>
<p>Many cars calculate oil life from engine revolutions, temperatures, and trip lengths rather than a fixed mileage. They're generally trustworthy when you use the oil grade and specification the manufacturer calls for. Remember to reset the monitor after each change.</p>

<h2>"Severe service" is more common than it sounds</h2>
<p>Most manuals list a shorter schedule for severe conditions. These commonly include:</p>
<ul>
<li>Mostly short trips where the engine never fully warms up</li>
<li>Stop-and-go city traffic or lots of idling</li>
<li>Towing or carrying heavy loads</li>
<li>Dusty roads, or very hot or very cold climates</li>
<li>Track days and spirited driving</li>
</ul>
<p>If that describes most of your driving, the severe schedule is the one to follow.</p>

<h2>Turbocharged and direct-injected engines</h2>
<p>Turbos run hot and their bearings depend on clean oil. Direct-injected engines can dilute oil with fuel, especially on short trips. Both are good reasons to use the exact oil specification your manufacturer lists and to avoid stretching intervals.</p>

<h2>Synthetic vs. conventional</h2>
<p>Many newer engines require synthetic. If yours does, use it. Even when it's optional, synthetic resists breakdown from heat better than conventional oil. Viscosity (like 0W-20 or 5W-30) and the approval spec printed on the bottle matter more than brand.</p>

<h2>Check it between changes</h2>
<p>Pull the dipstick every few fill-ups with the car level and the engine off for a few minutes. Some engines consume a little oil normally, and running low hurts an engine far more than a slightly late oil change.</p>
`,
  },
  {
    slug: "reading-a-maintenance-schedule",
    title: "How to Read a Car Maintenance Schedule",
    description: "Miles vs. months, normal vs. severe service, and how to turn your owner's manual into a plan you'll actually follow.",
    minutes: 4,
    body: `
<p>A maintenance schedule looks like a wall of numbers, but it follows a few simple rules.</p>

<h2>Whichever comes first</h2>
<p>Most items have two limits, like "every 30,000 miles or 24 months." Do the service when you hit either one. Fluids and rubber parts age with time, not just miles.</p>

<h2>Normal vs. severe</h2>
<p>Many manuals print two schedules. The severe one applies to short trips, heavy traffic, towing, extreme temperatures, and dusty roads — which describes a lot of everyday driving. See <a href="/guides/how-often-to-change-oil/">what counts as severe service</a>.</p>

<h2>Inspect vs. replace</h2>
<p>"Inspect" means look for wear, leaks, or damage and replace only if needed. "Replace" means swap it regardless of how it looks. Brake pads and belts are usually inspect items; spark plugs and filters are usually replace items.</p>

<h2>"Lifetime" fluids</h2>
<p>Some transmissions and differentials are labeled lifetime fill. That usually means the lifetime of the warranty period, not the car. Many mechanics still change these fluids somewhere between 60,000 and 100,000 miles for longevity. Check what your manufacturer and a trusted mechanic recommend.</p>

<h2>Turning it into a plan</h2>
<ul>
<li>Write down your current mileage and when each item was last done. If you don't know, assume it's due.</li>
<li>Group services that land near each other so you make fewer shop trips.</li>
<li>Keep receipts or a log. A complete service history helps resale value and makes warranty claims easier.</li>
</ul>
<p>Wrenched does this for you: add your car, log what's been done, and it shows what's due, coming up, or overdue. You can see a typical schedule for your car on its <a href="/specs/">spec page</a>.</p>
`,
  },
  {
    slug: "tire-rotation-patterns",
    title: "Tire Rotation Patterns for FWD, RWD, and AWD",
    description: "Which rotation pattern to use for your drivetrain, how often to rotate, and when you can't rotate at all.",
    minutes: 4,
    body: `
<p>Front and rear tires wear differently. Rotating them evens out the wear so the set lasts longer and the car handles predictably. A common interval is every 5,000 to 7,500 miles, which lines up nicely with many oil changes.</p>

<h2>Front-wheel drive: forward cross</h2>
<p>Fronts move straight back. Rears cross to the opposite side as they move forward (rear left goes to front right, rear right goes to front left).</p>

<h2>Rear-wheel drive and 4WD: rearward cross</h2>
<p>Rears move straight forward. Fronts cross to the opposite side as they move back.</p>

<h2>All-wheel drive: rearward cross or X pattern</h2>
<p>Many AWD makers recommend the rearward cross, while some suggest an X pattern (every tire moves diagonally). AWD systems can be sensitive to tires wearing unevenly, so rotating on schedule matters more here than on most cars. Check your manual.</p>

<h2>When the rules change</h2>
<ul>
<li><strong>Directional tires</strong> (an arrow on the sidewall) must stay on the same side. Swap them front to back only.</li>
<li><strong>Staggered setups</strong> with different front and rear sizes can't swap axles. If the tires aren't directional, you may be able to swap side to side — some need to be dismounted to do it.</li>
<li><strong>Full-size spare</strong> — some owners include it in a five-tire rotation. Only do this if it matches the other four.</li>
</ul>

<h2>After rotating</h2>
<p>Torque the lug nuts to spec in a star pattern (<a href="/guides/how-to-torque-lug-nuts/">here's how</a>), set tire pressures to the door-jamb sticker since fronts and rears are often different, and reset the TPMS if your car needs it.</p>
`,
  },
  {
    slug: "brake-fluid-explained",
    title: "Brake Fluid: Why It Needs Changing and Which Type to Use",
    description: "Why brake fluid absorbs water, DOT 3 vs. DOT 4 vs. DOT 5.1 vs. DOT 5, and how often to flush it.",
    minutes: 4,
    body: `
<p>Brake fluid is one of the most skipped maintenance items, and it's a real safety one.</p>

<h2>Why it goes bad</h2>
<p>Most brake fluid is <strong>hygroscopic</strong> — it absorbs moisture from the air over time. Water lowers the fluid's boiling point. Under hard braking, the fluid can boil and form vapor, and vapor compresses, which gives you a soft or sinking pedal right when you need it most. Moisture also corrodes brake lines and ABS components from the inside.</p>

<h2>How often</h2>
<p>Many manufacturers call for a flush every 2 to 3 years regardless of mileage. Track cars and cars that tow or drive in the mountains often change it more frequently. Dark, murky fluid is a sign it's overdue, though clear fluid can still have absorbed water.</p>

<h2>The types</h2>
<table>
<thead><tr><th>Type</th><th>Base</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>DOT 3</td><td>Glycol</td><td>Common in older and many everyday cars</td></tr>
<tr><td>DOT 4</td><td>Glycol</td><td>Higher boiling point; common in European and newer cars</td></tr>
<tr><td>DOT 5.1</td><td>Glycol</td><td>Highest boiling point of the glycol fluids</td></tr>
<tr><td>DOT 5</td><td>Silicone</td><td>Does <strong>not</strong> mix with the others; rarely used in modern cars</td></tr>
</tbody>
</table>
<p>DOT 3, 4, and 5.1 are generally compatible with each other, but you should use what's printed on your reservoir cap or in the manual. Never put DOT 5 silicone fluid into a system designed for glycol fluid.</p>

<h2>Handling tips</h2>
<ul>
<li>Use fluid from a freshly opened, sealed bottle. An opened bottle on the shelf keeps absorbing moisture.</li>
<li>Glycol brake fluid strips paint. Wipe up spills immediately and rinse with water.</li>
<li>On many cars with a manual transmission, the clutch hydraulics share the brake fluid reservoir, so flush both.</li>
<li>Bleeding order varies by car. Many start at the wheel farthest from the master cylinder, but ABS systems sometimes need a specific procedure or a scan tool.</li>
</ul>
`,
  },
  {
    slug: "coolant-types-explained",
    title: "Coolant Types Explained: Don't Mix Them Up",
    description: "IAT, OAT, and HOAT coolants, why color isn't a reliable guide, safe topping off, and when to flush.",
    minutes: 4,
    body: `
<p>Coolant keeps your engine from overheating in summer and freezing in winter, and it protects the cooling system from corrosion. The anti-corrosion additives are what wear out, and they differ a lot between coolant types.</p>

<h2>The main families</h2>
<ul>
<li><strong>IAT (Inorganic Additive Technology)</strong> — the traditional green coolant in older cars. Shorter life, often around 2 years or 30,000 miles.</li>
<li><strong>OAT (Organic Acid Technology)</strong> — long-life coolant, often orange, red, or pink. Commonly rated for 5 years or 100,000+ miles.</li>
<li><strong>HOAT (Hybrid OAT)</strong> — a mix of both, used by many manufacturers in various colors.</li>
</ul>

<h2>Color is not a spec</h2>
<p>Different brands dye coolant different colors, and two coolants the same color can be completely different chemistry. Go by the specification in your owner's manual or on the reservoir, not by color. "Universal" coolants exist, but using the manufacturer's specified type is the safe choice.</p>

<h2>Why mixing is a problem</h2>
<p>Mixing incompatible coolants can reduce corrosion protection and, in some cases, cause sludge or gel that clogs the radiator and heater core. If you're not sure what's in the system, a full flush and refill is the clean fix.</p>

<h2>Topping off safely</h2>
<ul>
<li><strong>Never open a hot radiator or pressurized reservoir cap.</strong> The coolant is under pressure and can spray and scald you. Wait until the engine is cool.</li>
<li>Top off at the overflow reservoir to the cold fill line.</li>
<li>Most coolant is mixed 50/50 with water. Buy pre-diluted, or mix concentrate with distilled water.</li>
<li>If you're topping off often, something is leaking. Look for drips, crusty residue on hoses, a sweet smell, or white exhaust smoke, and have it checked.</li>
</ul>

<h2>Disposal</h2>
<p>Coolant is toxic and tastes sweet to pets and kids. Store it sealed and take used coolant to an auto parts store or recycling center.</p>
`,
  },
];
