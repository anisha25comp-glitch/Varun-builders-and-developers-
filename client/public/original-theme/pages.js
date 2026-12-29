(() => {
  const $$=(s,c=document)=>[...c.querySelectorAll(s)];
  const $=(s,c=document)=>c.querySelector(s);
  const revealIO=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');revealIO.unobserve(entry.target);}
  }),{threshold:.12});
  $$('.inner-reveal,.inner-image-reveal').forEach(el=>revealIO.observe(el));

  // Subtle image parallax on inner pages.
  const imgs=$$('.contact-page-visual img');
  const update=()=>{
    const vh=innerHeight;
    imgs.forEach(img=>{
      const r=img.parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>vh)return;
      const p=((r.top+r.height/2)-vh/2)/vh;
      img.style.transform=`scale(1.06) translate3d(0,${p*-2.8}%,0)`;
    });
  };
  addEventListener('scroll',update,{passive:true});update();
})();
