const categories = [{"left": "Sweet", "right": "Sour"}, {"left": "Good Movie", "right": "Bad Movie"}, {"left": "Underrated", "right": "Overrated"}, {"left": "Delicious", "right": "Disgusting"}, {"left": "Good City", "right": "Bad City"}, {"left": "Healthy", "right": "Unhealthy"}, {"left": "Smart", "right": "Stupid"}, {"left": "Strong", "right": "Weak"}, {"left": "Good Drink", "right": "Bad Drink"}, {"left": "Fiction", "right": "Non-Fiction"}, {"left": "Luxury", "right": "Not Luxury"}, {"left": "Silent Place", "right": "Noisy Place"}, {"left": "Introvert", "right": "Extrovert"}, {"left": "Luxurious Car", "right": "Not Luxurious Car"}, {"left": "Sporty Car", "right": "Not Sporty Car"}, {"left": "Underdog Victory", "right": "Dominant Victory"}, {"left": "Cute", "right": "Scary"}, {"left": "Rich", "right": "Poor"}, {"left": "Good Festival", "right": "Bad Festival"}, {"left": "Good Time of the Year", "right": "Bad Time of the Year"}, {"left": "Good Movie Character", "right": "Evil Movie Character"}, {"left": "Easy to Cook", "right": "Hard to Cook"}, {"left": "Good Habit", "right": "Bad Habit"}, {"left": "Happy Song", "right": "Sad Song"}, {"left": "Overpaid Job", "right": "Underpaid Job"}, {"left": "Best Time to Travel To", "right": "Worst Time to Travel To"}, {"left": "Cheap", "right": "Expensive"}, {"left": "Cold", "right": "Hot"}, {"left": "Rough", "right": "Smooth"}, {"left": "Slippery", "right": "Sticky"}, {"left": "Soft", "right": "Hard"}, {"left": "Flexible", "right": "Rigid"}, {"left": "Beautiful City", "right": "Ugly City"}, {"left": "Essential School Supply", "right": "Fun School Supply"}, {"left": "Good Weather", "right": "Bad Weather"}, {"left": "Nice Bird Sound", "right": "Bad Bird Sound"}, {"left": "Formal Outfit", "right": "Casual Outfit"}, {"left": "Good Superpower", "right": "Bad Superpower"}, {"left": "Good Imaginary Law", "right": "Bad Imaginary Law"}, {"left": "Overrated Food", "right": "Underrated Food"}, {"left": "Best Breakfast", "right": "Worst Breakfast"}, {"left": "Best Pizza Topping", "right": "Worst Pizza Topping"}, {"left": "Best Ice Cream Flavour", "right": "Worst Ice Cream Flavour"}, {"left": "Best Cake Flavour", "right": "Worst Cake Flavour"}, {"left": "Refreshing Drink", "right": "Comforting Drink"}, {"left": "Best Street Food", "right": "Worst Street Food"}, {"left": "Best Fruit", "right": "Worst Fruit"}, {"left": "Best Movie Genre", "right": "Worst Movie Genre"}, {"left": "Best Thing to Buy for ₹100", "right": "Worst Thing to Buy for ₹100"}, {"left": "Best Thing to Collect", "right": "Worst Thing to Collect"}, {"left": "Best Place to Sit", "right": "Worst Place to Sit"}, {"left": "Best Smell", "right": "Worst Smell"}, {"left": "Good Holiday Destination", "right": "Bad Holiday Destination"}, {"left": "Best Place to Live", "right": "Worst Place to Live"}, {"left": "Good Tourist Attraction", "right": "Bad Tourist Attraction"}, {"left": "Best Carnival Ride", "right": "Worst Carnival Ride"}, {"left": "Best Period", "right": "Worst Period"}, {"left": "Best Animal to Have as a Pet", "right": "Worst Animal to Have as a Pet"}, {"left": "Fast", "right": "Slow"}, {"left": "Beautiful Insect", "right": "Scary Insect"}, {"left": "Best Fish", "right": "Worst Fish"}, {"left": "Best Bird", "right": "Worst Bird"}, {"left": "Best Animal Sound", "right": "Worst Animal Sound"}, {"left": "Best Thing to Have Unlimited", "right": "Worst Thing to Have Unlimited"}, {"left": "Best Ability to Have for One Day", "right": "Worst Ability to Have for One Day"}, {"left": "Most Satisfying Texture", "right": "Least Satisfying Texture"}, {"left": "Best Number", "right": "Worst Number"}, {"left": "Best Colour", "right": "Worst Colour"}, {"left": "Best Sound", "right": "Worst Sound"}, {"left": "Best Weather for Sleeping", "right": "Worst Weather for Sleeping"}, {"left": "Want to Visit This Country", "right": "Don't Want to Visit This Country"}, {"left": "Best Place to Be Able to Teleport To", "right": "Worst Place to Be Able to Teleport To"}, {"left": "Best Thing to See in a Dream", "right": "Worst Thing to Be in a Dream"}, {"left": "Best Soup", "right": "Worst Soup"}, {"left": "Best Food to Eat by Hand", "right": "Worst Food to Eat by Hand"}, {"left": "Best Drink to Drink Cold", "right": "Worst Drink to Drink Cold"}, {"left": "Best Food to Eat Hot", "right": "Worst Food to Eat Hot"}, {"left": "Good Band/Artist", "right": "Bad Band/Artist"}, {"left": "Best Pen", "right": "Worst Pen"}, {"left": "Best Planet to Visit", "right": "Worst Planet to Visit"}, {"left": "Best Temperature", "right": "Worst Temperature"}, {"left": "Best Way to Welcome a Guest", "right": "Worst Way to Welcome a Guest"}, {"left": "Dark", "right": "Light"}, {"left": "Best Colour on a Rainbow", "right": "Worst Colour on a Rainbow"}, {"left": "Natural", "right": "Artificial"}, {"left": "Best Meme", "right": "Worst Meme"}, {"left": "Best Buffet Food", "right": "Worst Buffet Food"}, {"left": "Most Peaceful Country Border", "right": "Least Peaceful Country Border"}, {"left": "Good Fictional Character Name", "right": "Bad Fictional Character Name"}, {"left": "Appropriate Time to Laugh", "right": "Inappropriate Time to Laugh"}, {"left": "Harmless Awkward Moment", "right": "Unforgettable Awkward Moment"}, {"left": "Big", "right": "Small"}, {"left": "Good Time to Wake Up", "right": "Bad Time to Wake Up"}, {"left": "Good Time to Go to Bed", "right": "Bad Time to Go to Bed"}, {"left": "Best Time to Have Breakfast", "right": "Worst Time to Have Breakfast"}, {"left": "Best Time to Have Dinner", "right": "Worst Time to Have Dinner"}, {"left": "Best Time to Have Lunch", "right": "Worst Time to Have Lunch"}, {"left": "Best Mode of Transportation", "right": "Worst Mode of Transportation"}, {"left": "Valuable", "right": "Invaluable"}, {"left": "Best Excuse for Being Late", "right": "Worst Excuse for Being Late"}];

const $ = (id) => document.getElementById(id);
const cx = 320, cy = 315, radius = 225;
let state = {
  categoryIndex: -1,
  target: 90,
  guess: 90,
  phase: "hint", // hint -> guess -> reveal
  team: 1,
  scores: [0, 0],
  scored: false,
  dragging: false
};

function point(angle, r=radius) {
  const rad = angle * Math.PI / 180;
  return { x: cx - r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}
function arcPath(start, end, r=radius) {
  if (end <= start) return "";
  const p1 = point(start, r), p2 = point(end, r);
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
}
function setArc(el, start, end, r=radius) {
  el.setAttribute("d", arcPath(start, end, r));
}
function renderZones() {
  const group = $("zones");
  group.innerHTML = "";
  if (state.phase === "guess") return;
  const bands = [
    {a: state.target-16, b: state.target-10, cls:"zone zone-yellow"},
    {a: state.target-10, b: state.target-4, cls:"zone zone-orange"},
    {a: state.target-4, b: state.target+4, cls:"zone zone-blue"},
    {a: state.target+4, b: state.target+10, cls:"zone zone-orange"},
    {a: state.target+10, b: state.target+16, cls:"zone zone-yellow"}
  ];
  bands.forEach(b => {
    const a = Math.max(0,b.a), end = Math.min(180,b.b);
    if (end <= a) return;
    const path = document.createElementNS("http://www.w3.org/2000/svg","path");
    path.setAttribute("d",arcPath(a,end));
    path.setAttribute("class",b.cls);
    group.appendChild(path);
  });
}
function renderNeedle() {
  const p = point(state.guess, 188);
  $("needleLine").setAttribute("x2",p.x);
  $("needleLine").setAttribute("y2",p.y);
  $("needleKnob").setAttribute("cx",p.x);
  $("needleKnob").setAttribute("cy",p.y);
  $("needleGroup").style.opacity = state.phase === "hint" ? ".18" : "1";
  $("needleKnob").style.pointerEvents = state.phase === "guess" ? "auto" : "none";
  $("needleKnob").style.cursor = state.phase === "guess" ? "grab" : "default";
}
function renderTargetMarker() {
  const marker = $("targetMarker");
  if (state.phase !== "reveal") { marker.setAttribute("d",""); return; }
  const p1=point(state.target,151), p2=point(state.target,181);
  marker.setAttribute("d",`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`);
}
function render() {
  const cat = categories[state.categoryIndex];
  $("leftEndpoint").textContent = cat.left;
  $("rightEndpoint").textContent = cat.right;
  $("categoryName").textContent = `${cat.left} or ${cat.right}?`;
  $("roundLabel").textContent = `TEAM ${state.team}'S TURN`;
  $("teamOneCard").classList.toggle("active",state.team===1);
  $("teamTwoCard").classList.toggle("active",state.team===2);
  $("scoreOne").textContent = state.scores[0];
  $("scoreTwo").textContent = state.scores[1];
  $("phasePill").textContent = state.phase==="hint" ? "HINT GIVER VIEW" : state.phase==="guess" ? "GUESSING TEAM VIEW" : "RESULT REVEALED";
  $("mainActionText").textContent = state.phase==="hint" ? "Hide Sector" : state.phase==="guess" ? "Confirm & Reveal" : "Reroll";
  $("dialHint").textContent = state.phase==="hint" ? "The target is visible to the hint giver." : state.phase==="guess" ? "Drag the needle to your team's answer." : `Your team scored ${scoreFor(state.guess)} point${scoreFor(state.guess)===1?"":"s"}!`;
  $("instruction").innerHTML = state.phase==="hint"
    ? '<span class="instruction-icon">✦</span><span><strong>Hint giver:</strong> Study the target and give your team a clue that points somewhere on the spectrum.</span>'
    : state.phase==="guess"
    ? '<span class="instruction-icon">↔</span><span><strong>Guessing team:</strong> Talk it out, then drag the needle to where you think the clue belongs.</span>'
    : `<span class="instruction-icon">✦</span><span><strong>${scoreFor(state.guess)} points!</strong> ${scoreMessage(scoreFor(state.guess))} Press Reroll when you're ready for the next team's turn.</span>`;
  $("mainAction").disabled = false;
  renderZones(); renderNeedle(); renderTargetMarker();
}
function scoreFor(angle) {
  const d = Math.abs(angle-state.target);
  if (d <= 4) return 5;
  if (d <= 10) return 4;
  if (d <= 16) return 3;
  return 0;
}
function scoreMessage(n) {
  return n===5 ? "Bullseye — perfectly judged." : n===4 ? "Very close — nice reading." : n===3 ? "You found the outer scoring zone." : "Outside the scoring zones. Better luck next round.";
}
function randomInt(max) { return Math.floor(Math.random()*max); }
function newRound(nextTeam=false) {
  if (nextTeam) state.team = state.team===1 ? 2 : 1;
  state.categoryIndex = randomInt(categories.length);
  state.target = 4 + Math.random()*172; // blue centre stays fully inside the 180° board
  state.guess = 90;
  state.phase = "hint";
  state.scored = false;
  render();
}
function angleFromPointer(event) {
  const svg = $("dial");
  const pt = svg.createSVGPoint();
  pt.x = event.clientX; pt.y = event.clientY;
  const p = pt.matrixTransform(svg.getScreenCTM().inverse());
  const dx = cx-p.x, dy = cy-p.y;
  let angle = Math.atan2(dy,dx)*180/Math.PI;
  return Math.max(0,Math.min(180,angle));
}
function updateGuess(event) {
  if (state.phase!=="guess" || !state.dragging) return;
  state.guess = angleFromPointer(event);
  renderNeedle();
}
$("needleKnob").addEventListener("pointerdown",e=>{
  if(state.phase!=="guess") return;
  state.dragging=true;
  $("needleKnob").setPointerCapture(e.pointerId);
  e.preventDefault();
});
$("dial").addEventListener("pointerdown",e=>{
  if(state.phase!=="guess") return;
  state.dragging=true;
  state.guess=angleFromPointer(e);
  renderNeedle();
  e.preventDefault();
});
$("dial").addEventListener("pointermove",updateGuess);
$("dial").addEventListener("pointerup",()=>state.dragging=false);
$("dial").addEventListener("pointercancel",()=>state.dragging=false);

$("mainAction").addEventListener("click",()=>{
  if(state.phase==="hint"){
    state.phase="guess";
    state.guess=90;
  } else if(state.phase==="guess"){
    state.phase="reveal";
    if(!state.scored){
      state.scores[state.team-1]+=scoreFor(state.guess);
      state.scored=true;
    }
  } else {
    newRound(true);
    return;
  }
  render();
});
$("howToPlay").addEventListener("click",()=>$("helpDialog").showModal());
$("closeHelp").addEventListener("click",()=>$("helpDialog").close());
$("helpDialog").addEventListener("click",e=>{if(e.target===$("helpDialog"))$("helpDialog").close()});
$("resetScores").addEventListener("click",()=>{
  if(confirm("Reset both team scores to zero?")){
    state.scores=[0,0]; render();
  }
});
setArc($("baseArc"),0,180);
setArc($("innerArc"),0,180,172);
newRound(false);
