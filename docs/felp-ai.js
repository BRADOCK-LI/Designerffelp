(() => {
  if (document.getElementById('felp-ai')) return;
  const host = document.createElement('div');
  host.id = 'felp-ai';
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `
  <style>
  :host{all:initial;--edge:max(16px,env(safe-area-inset-right));--low:max(16px,env(safe-area-inset-bottom));font:15px/1.45 Inter,Arial,sans-serif;color:white}
  *{box-sizing:border-box}
  button,input,a{font:inherit;color:inherit}
  button,a{cursor:pointer;text-decoration:none;border:0;background:none;padding:0}
  button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid currentColor;outline-offset:2px}
  #launch{position:fixed;right:var(--edge);bottom:var(--low);z-index:1000;padding:6px 17px 6px 6px;display:flex;align-items:center;gap:8px;background:white;color:#090909;border-radius:44px;border:1px solid #ddd;box-shadow:0 4px 24px #0005;font:700 15px 'Space Grotesk',Arial,sans-serif;letter-spacing:-.04em}
  img{display:block;width:38px;height:38px;border-radius:50%;background:white;transition:transform .8s cubic-bezier(.2,.7,.2,1)}
  #launch:hover img,#launch:focus-visible img{transform:rotate(90deg)}
  dialog{color:#fff;position:fixed;inset:auto var(--edge) var(--low) auto;margin:0;width:min(396px,calc(100vw - 32px));height:min(620px,calc(100dvh - 36px));max-width:none;max-height:none;border-radius:24px;background:rgba(15,15,16,.965);backdrop-filter:blur(24px);border:1px solid #444;padding:0;box-shadow:0 18px 70px #0008;overflow:hidden;font:inherit;color-scheme:dark}
  dialog[open]{display:flex;flex-direction:column;animation:open .25s ease-out}
  dialog::backdrop{background:#0003}
  header,footer,.row{display:flex;align-items:center;gap:10px}
  header{padding:16px 16px 16px 18px;border-bottom:1px solid #393939}
  header strong{font:700 19px 'Space Grotesk',Arial,sans-serif;letter-spacing:-.04em}
  small{display:block;color:#bdbdbd;font-size:12px}
  #close{margin-left:auto;font:26px Arial;width:42px;height:42px;border-radius:50%;background:#292929}
  main{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:18px;scrollbar-width:thin}
  p{margin:0 0 12px;white-space:pre-wrap;overflow-wrap:anywhere;width:fit-content;max-width:94%;padding:12px 15px;border-radius:17px 17px 17px 4px;background:#28282b}
  .user{background:#fff;color:#111;margin-left:auto;border-radius:17px 17px 4px 17px}
  #choices{display:flex;gap:7px;flex-wrap:wrap}
  #choices>*{padding:10px 14px;border-radius:22px;border:1px solid #656565;font-size:14px;text-align:left}
  #choices a{background:white;color:#111}
  #choices button:hover,#close:hover,footer button:hover{background:#414141}
  footer{padding:6px 15px;border-top:1px solid #393939;justify-content:space-between}
  footer button{font-size:13px;padding:10px;border-radius:18px}
  .row{background:#222;border:1px solid #474747;margin:0 14px 14px;border-radius:26px;padding:5px 5px 5px 15px}
  input{background:none;border:0;min-width:0;flex:1;font-size:16px}
  input::placeholder{color:#bbb}
  .row button{border-radius:50%;background:#fff;color:#111;width:40px;height:40px;font-size:23px}
  #typing{letter-spacing:.2em;animation:pulse .5s alternate infinite}
  @keyframes open{from{opacity:0;transform:translateY(12px)}}
  @keyframes pulse{from{opacity:.35}}
  @media(max-width:600px){#launch{padding:5px;right:12px}#launch span{display:none}dialog{width:calc(100vw - 24px);right:12px;height:min(600px,calc(100dvh - 32px))}}
  @media(prefers-reduced-motion:reduce){*,dialog[open],#typing{animation:none;transition:none}}
  </style>
  <button id="launch" aria-label="Abrir assistente FELP.AI" aria-haspopup="dialog" aria-expanded="false"><img src="./assets/elemento-projeto001-poster.webp" alt=""><span>FELP.AI</span></button>
  <dialog aria-label="FELP.AI — Assistente virtual">
    <header><img src="./assets/elemento-projeto001-poster.webp" alt=""><div><strong>FELP.AI</strong><small>Assistente com respostas programadas</small></div><button id="close" aria-label="Fechar assistente" autofocus>×</button></header>
    <main><div role="log" aria-label="Conversa" aria-live="polite"></div><p id="typing" aria-hidden="true" hidden>•••</p><div id="choices"></div></main>
    <footer><button id="menu">Menu</button><button id="clear">Limpar conversa</button></footer>
    <div class="row"><input autocomplete="off" maxlength="350" aria-label="Mensagem para FELP.AI" placeholder="Digite uma pergunta…"><button id="send" aria-label="Enviar mensagem">↑</button></div>
  </dialog>`;
  document.body.append(host);
  const $ = q => root.querySelector(q);
  const dialog=$('dialog'), log=$('[role=log]'), choices=$('#choices'), field=$('input');
  const wa='https://wa.me/5548920023095?text=';
  let timer, step=-1, answers=[];
  function scroll(){ $('main').scrollTop=$('main').scrollHeight; }
  function bubble(text,user=false){
    const item=document.createElement('p');
    item.textContent=text;
    if(user)item.className='user';
    log.append(item);
    while(log.childElementCount>26)log.firstElementChild.remove();
  }
  function cancel(){
    clearTimeout(timer);
    $('#typing').hidden=true;
    choices.replaceChildren();
  }
  function reply(text,actions=[],instant=false){
    cancel();
    const render=()=>{
      $('#typing').hidden=true;
      bubble(text);
      for(const [label,action] of actions){
        const link=typeof action==='string';
        const el=document.createElement(link?'a':'button');
        el.textContent=label;
        if(link){
          el.href=action;
          if(action.startsWith(wa)){el.target='_blank';el.rel='noopener noreferrer'}
          else el.onclick=()=>dialog.close();
        }else el.onclick=()=>{field.value='';bubble(label,true);action()};
        choices.append(el);
      }
      scroll();
    };
    if(instant||matchMedia('(prefers-reduced-motion:reduce)').matches)render();
    else {$('#typing').hidden=false;scroll();timer=setTimeout(render,340)}
  }
  const services=[
    ['Identidade visual','O Felipe desenvolve o conceito da marca, o logotipo, a paleta, a tipografia e aplicações para o dia a dia.','PurAçaí','./puracai.html'],
    ['Social media','O Felipe cria um sistema visual para posts e campanhas, com peças que mantêm a identidade da marca.','Projetos','./#client-projects'],
    ['Direção de arte','O Felipe define a linguagem visual, as referências e a composição das peças do projeto.','Wakandanos','./senador-side.html#wakandanos'],
    ['Motion design','Logos e elementos visuais ganham movimento em animações para a marca.','Estudos de movimento','./#fd-motion'],
    ['Capa de álbum','O Felipe cria capas para singles e álbuns, com adaptações para plataformas como Spotify e YouTube.','Senador Side','./senador-side.html'],
    ['Campanhas','Um conceito visual central orienta as peças de uma campanha em diferentes formatos.','PurAçaí','./puracai.html']
  ];
  const quote=['Pedir orçamento',()=>start()];
  const contact=['Falar com Felipe',()=>reply('Abra o WhatsApp para conversar com o Felipe. Você pode editar a mensagem antes de enviá-la.',[['Abrir WhatsApp ↗',wa+encodeURIComponent('Olá, Felipe! Vim pelo site e gostaria de conversar sobre um projeto.')]])];
  const showServices=()=>reply('Qual serviço você quer conhecer?',services.map(([name],i)=>[name,()=>detail(i)]));
  function detail(i){
    const [name,description,project,path]=services[i];
    reply(description,[['Ver '+project+' ↗',path],['Orçar '+name,()=>start(name)],['Outros serviços',showServices]]);
  }
  const projects=()=>reply('Para ver capas musicais, explore Senador Side. Para uma marca de delivery, conheça PurAçaí.',[
    ['Senador Side ↗','./senador-side.html'],['Wakandanos ↗','./senador-side.html#wakandanos'],['Criminal ↗','./senador-side.html#criminal'],['PurAçaí ↗','./puracai.html'],quote]);
  const faq=()=>reply('O que você gostaria de saber?',['Quanto custa?','Qual é o prazo?','Como funciona o processo?','Onde fica o estúdio?'].map(q=>[q,()=>ask(q)]));
  function menu(first=false){
    step=-1;answers=[];field.placeholder='Digite uma pergunta…';
    reply(first?'Olá! Sou o assistente virtual da Felpdesigner. O que você tem em mente?':'Como posso ajudar?',[quote,['Conhecer serviços',showServices],['Explorar projetos',projects],['Dúvidas frequentes',faq],contact],first);
  }
  const questions=[
    ['Qual projeto você quer desenvolver?',[...services.map(s=>s[0]),'Outro projeto']],
    ['Quanto pretende investir? Essas faixas servem só para orientar a proposta.',['Até R$ 500','De R$ 501 a R$ 1.500','De R$ 1.501 a R$ 3.000','Acima de R$ 3.000','Quero uma sugestão']],
    ['Quando precisa da entrega?',['Em até 7 dias','Em 2 a 4 semanas','Em mais de um mês','Prazo flexível']],
    ['Quer descrever sua ideia? Evite dados pessoais.',['Pular']]
  ];
  function start(service){answers=service?[service]:[];step=answers.length;question()}
  function advance(value){answers[step]=value;step++;question()}
  function question(){
    field.placeholder=step===3?'Conte sua ideia…':'Digite sua resposta…';
    const back=['Voltar',()=>{step--;question()}];
    if(step===4){
      const text=['Olá, Felipe! Gostaria de pedir um orçamento.','Projeto: '+answers[0],'Investimento: '+answers[1],'Prazo: '+answers[2],answers[3]&&'Ideia: '+answers[3]].filter(Boolean).join('\n');
      field.placeholder='Digite uma pergunta…';
      reply(text+'\n\nConfira o pedido. Ao abrir o WhatsApp, o texto será compartilhado com esse serviço. Você decide se envia ao Felipe.',[['Abrir WhatsApp ↗',wa+encodeURIComponent(text)],back,['Refazer pedido',()=>start()]]);
      return;
    }
    const [prompt,options]=questions[step];
    const actions=options.map(label=>[label,()=>advance(label==='Pular'?'':label)]);
    if(step)actions.push(back);
    reply((step+1)+' / 4 · '+prompt,actions);
  }
  function ask(text){
    const q=text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    if(/^(menu|inicio|cancelar|sair)$/.test(q))return menu();
    if(step>=0&&step<4)return advance(text);
    step=-1;
    if(/whats|contato|atendente|falar com/.test(q))return contact[1]();
    if(/preco|valor|cust|quanto cobra/.test(q))return reply('O preço depende das peças, dos formatos e do prazo. Posso preparar um resumo para o Felipe avaliar e enviar uma proposta.',[quote,contact]);
    if(/prazo|demora|quanto tempo|entrega/.test(q))return reply('O Felipe confirma o prazo conforme o escopo e a agenda. Inclua a data desejada no pedido.',[quote,contact]);
    if(/onde|cidade|localiza/.test(q))return reply('O Felipe trabalha em Florianópolis, SC. Você pode iniciar o projeto pelo WhatsApp.',[contact]);
    if(/processo|etapas|como funciona/.test(q))return reply('O projeto passa por conversa inicial, definição do conceito, criação e entrega com orientação de uso.',[['Ver processo ↗','./#process'],quote]);
    if(/orcamento|contratar|proposta/.test(q))return start();
    if(/criminal|wakandanos|senador|acai|portfolio|exemplos|trabalhos|projetos/.test(q))return projects();
    const i=[/logo|identidade|branding|marca/,/social|instagram|posts?|redes/,/direcao/,/motion|anima/,/capa|album|single|musica|spotify/,/campanha|key visual/].findIndex(re=>re.test(q));
    if(i>=0)return detail(i);
    if(/servico|oferece|fazem/.test(q))return showServices();
    if(/^(oi|ola|bom dia|boa tarde|boa noite)\b/.test(q))return menu();
    reply('Ainda não tenho uma resposta pronta para essa pergunta. Quer explorar os serviços ou falar com o Felipe?',[['Serviços',showServices],contact,quote]);
  }
  function send(){
    const text=field.value.trim();
    if(!text)return;
    field.value='';bubble(text,true);ask(text);
  }
  $('#launch').onclick=()=>{
    dialog.showModal();
    $('#launch').setAttribute('aria-expanded','true');
    if(!log.childElementCount)menu(true);
    scroll();
  };
  $('#close').onclick=()=>dialog.close();
  dialog.onclose=()=>$('#launch').setAttribute('aria-expanded','false');
  dialog.onclick=e=>{const b=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close()};
  $('#menu').onclick=()=>{field.value='';menu()};
  $('#clear').onclick=()=>{field.value='';log.replaceChildren();menu(true)};
  $('#send').onclick=send;
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();send()}};
})();