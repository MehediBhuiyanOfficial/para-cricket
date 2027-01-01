// Victory/defeat share card — restored (was missing, court P0).
const bn=(e)=>String(e).replace(/\d/g,(d)=>"০১২৩৪৫৬৭৮৯"[Number(d)]);
const PLACE={village:"গ্রামের উঠান",bali:"বালির মাঠ",pukur:"পুকুর পাড়",city:"ঢাকার গলি",chhad:"ছাদ"};
export async function drawCard(d, stamp){
  const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;
  const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#101c26");g.addColorStop(.65,"#1d3a2a");g.addColorStop(1,"#2a1608");
  x.fillStyle=g;x.fillRect(0,0,W,H);
  // bulb glow
  const rg=x.createRadialGradient(W/2,300,20,W/2,300,520);rg.addColorStop(0,"rgba(255,198,80,.85)");rg.addColorStop(1,"rgba(255,198,80,0)");
  x.fillStyle=rg;x.fillRect(0,0,W,900);
  x.textAlign="center";
  x.fillStyle="#ffc650";x.font="800 64px 'Baloo Da 2','Hind Siliguri',sans-serif";
  x.fillText("পাড়ার ক্রিকেট",W/2,150);
  x.fillStyle="#fff2d6";x.font="800 110px 'Baloo Da 2','Hind Siliguri',sans-serif";
  x.fillText(d.win?"জিতছি রে!":"হাইরা গেছি!",W/2,330);
  const my=(d.myScore||d.score||[0,0]);
  x.font="800 190px 'Baloo Da 2',sans-serif";x.fillStyle=d.win?"#ffc650":"#c3d2d8";
  x.fillText(bn(my[0])+" - "+bn(my[1]),W/2,560);
  const names=(a)=>(a||[]).map(p=>p.name).join(" + ");
  x.font="700 52px 'Hind Siliguri',sans-serif";x.fillStyle="#fff2d6";
  x.fillText(names(d.winners),W/2,680);
  x.font="600 40px 'Hind Siliguri',sans-serif";x.fillStyle="#c3d2d8";
  x.fillText("বনাম  "+names(d.losers),W/2,750);
  x.font="600 44px 'Hind Siliguri',sans-serif";x.fillStyle="#fff2d6";
  const stats=[];
  if(d.longest)stats.push("সেরা দান "+bn(d.longest)+" বল");
  if(d.smashes)stats.push("ছক্কা "+bn(d.smashes));
  if(d.fastest)stats.push("জোর "+bn(d.fastest)+" কিমি/ঘণ্টা");
  if(stats.length)x.fillText(stats.join("  ·  "),W/2,860);
  if(d.career&&d.career.played){
    x.font="700 44px 'Hind Siliguri',sans-serif";x.fillStyle="#ffc650";
    x.fillText("জয় "+bn(d.career.wins||0)+" · হার "+bn(d.career.losses||0)+" · টানা জয় "+bn(d.career.streak||0),W/2,950);
  }
  x.font="600 42px 'Hind Siliguri',sans-serif";x.fillStyle="#c3d2d8";
  x.fillText((PLACE[d.place]||"")+(stamp?"  ·  "+stamp:""),W/2,1060);
  x.fillStyle="#a8231c";const bw=760,bh=110,bx=(W-bw)/2,by=1130;
  x.beginPath();x.roundRect(bx,by,bw,bh,55);x.fill();
  x.fillStyle="#fff2d6";x.font="800 54px 'Baloo Da 2','Hind Siliguri',sans-serif";
  x.fillText(d.win?"আমারে হারাইতে পারবি?":"প্রতিশোধের দান খেলবি?",W/2,by+72);
  return c;
}
