(function(){
const $=s=>document.querySelector(s);
const fab=$('#chatFab'),box=$('#chat'),msgs=$('#msgs'),chips=$('#chips'),form=$('#chatForm'),inp=$('#chatIn');
const SITE='https://www.nomaplay.com/';
const L=(t,u)=>`<a href="${u||SITE}" target="_blank" rel="noopener">${t}</a>`;
/* Respostas baseadas apenas no conteúdo verificado do site oficial nomaplay.com, da Google Play e dos termos de uso. */
const KB=[
 {k:['oi','ola','olá','bom dia','boa tarde','boa noite','hello','hey'],a:'Oi! Eu respondo dúvidas sobre o Noma Play: o que é, preço, teste grátis, instalação e como adicionar a lista. O que você quer saber?'},
 {k:['canal','canais','lista inclui','inclui','conteudo','conteúdo','filme','serie','série','tem jogo'],a:`O Noma Play não inclui canais nem listas. Ele é um player: você usa a lista do seu fornecedor. A Noma Play não fornece, hospeda, transmite, vende ou distribui conteúdo.`},
 {k:['preco','preço','quanto','valor','custa','assinatura','plano','pagar','pagamento','renovar','ativar'],a:`A assinatura ou renovação custa R$ 24,90 por ano, por aparelho (12 meses). Para ativar ou renovar, use o site oficial: ${L('nomaplay.com')}.`},
 {k:['gratis','grátis','teste','trial','7 dias','gratuito'],a:`Aparelhos elegíveis têm direito a 7 dias grátis. O teste começa quando você salva a primeira lista válida. A disponibilidade do teste depende da elegibilidade do aparelho.`},
 {k:['o que e','o que é','noma play','nomaplay','app','aplicativo','sobre'],a:'O Noma Play é um aplicativo player para TV. Você instala no aparelho e informa os dados da lista do seu fornecedor. A interface foi feita para tela grande e controle remoto.'},
 {k:['instalar','baixar','download','onde','loja','lg','android','google tv','fire','amazon','roku','smart tv'],a:`Procure por NomaPlay na loja da sua TV: LG Content Store (LG), Google Play (Android TV e Google TV), Amazon Appstore (Fire TV) ou Loja de canais (Roku). A disponibilidade pode variar conforme o modelo da TV. Google Play: ${L('ver o app','https://play.google.com/store/apps/details?id=com.nomaplay')}.`},
 {k:['mac','macbook','apple','macos','iphone','ios','samsung','windows','computador','pc'],a:`O Noma Play está disponível para LG, Android TV e Google TV, Fire TV, Roku e Windows (instalação assistida pelo suporte). Não há versão para Apple nem para Samsung no Brasil. Veja detalhes no ${L('site oficial')}.`},
 {k:['vincular','codigo','código','qr','pareamento','parear','conectar','celular','mac address','chave'],a:`Abra o Noma Play na TV e anote o código da tela. Para configurar pelo celular, leia o QR Code de login. Você também pode digitar provedor, usuário e senha direto no aparelho. O envio da lista é feito no ${L('site oficial')}.`},
 {k:['adicionar','lista','playlist','dns','url','servidor','provedor','fornecedor','usuario','usuário','senha','login'],a:`Há três jeitos de adicionar: informar provedor, usuário e senha; usar o endereço do servidor (DNS ou URL) com usuário e senha; ou colar o link completo da lista. Tudo isso você recebe do seu fornecedor. Configure em ${L('nomaplay.com')}.`},
 {k:['perfil','padrao','padrão','premium','visual','interface','design'],a:'O Noma Play tem dois perfis de interface: o padrão, simples e fácil, e o premium, muito mais estiloso e moderno. Veja os dois na seção Perfis aqui da página.'},
 {k:['crianca','criança','filho','parental','controle parental','menor'],a:'O app tem controle parental. O uso por crianças e adolescentes deve ter autorização e acompanhamento de um responsável legal.'},
 {k:['revenda','revender','revendedor','parceiro','parceria','painel','credito','crédito'],a:`Para revendedores existe o Painel de Revenda, com créditos, clientes, validades e renovações. Cada dispositivo elegível tem um teste de 7 dias. Cadastro e detalhes: ${L('Quero ser parceiro')}.`},
 {k:['suporte','ajuda','contato','falar','atendimento','problema','erro','nao funciona','não funciona'],a:`Para suporte, use os canais oficiais no ${L('site oficial')}. Se for problema com canais ou conteúdo, fale com o seu provedor, porque o app não fornece conteúdo.`},
 {k:['termos','privacidade','legal','lgpd','dados'],a:`Termos de uso: ${L('ler','https://www.nomaplay.com/termos_de_uso.html')}. Política de privacidade: ${L('ler','https://www.nomaplay.com/politica-privacidade.html')}.`},
 {k:['cookie','rastreio','pixel'],a:'Este site só carrega estatísticas se você aceitar nas preferências de cookies. Você pode mudar a escolha a qualquer hora no rodapé.'},
 {k:['obrigado','obrigada','valeu','thanks'],a:'De nada! Se precisar de mais alguma coisa sobre o Noma Play, é só perguntar.'}
];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ');
function answer(q){const n=' '+norm(q)+' ';let best=null,bs=0;KB.forEach(e=>{let s=0;e.k.forEach(k=>{const kk=norm(k).trim();if(n.includes(' '+kk+' ')||(kk.length>4&&n.includes(kk)))s+=kk.length>4?2:1});if(s>bs){bs=s;best=e}});
 return best?best.a:`Não tenho essa informação aqui. Para pareamento, pagamento e suporte, o canal oficial é o ${L('site oficial')}. Posso ajudar com preço, teste grátis, instalação, perfis ou revenda.`}
function add(h,c){const d=document.createElement('div');d.className='m '+c;d.innerHTML=h;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function bot(q){const t=add('...','b typing');setTimeout(()=>{t.remove();add(answer(q),'b');if(window.NomaTrack)NomaTrack('chat_answer')},550+Math.random()*450)}
function ask(q){if(!q.trim())return;add(q.replace(/</g,'&lt;'),'u');bot(q)}
['Quanto custa?','Tem teste grátis?','Como instalo na minha TV?','O app tem canais?','Sou revendedor'].forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>ask(t);chips.appendChild(b)});
let started=false;
function toggle(o){box.hidden=!o;if(o&&!started){started=true;add('Oi! Sou o assistente do Noma Play. Respondo só com o que está no site oficial. Pergunte sobre preço, teste grátis, instalação, perfis ou revenda.','b')}if(o&&window.NomaTrack)NomaTrack('chat_open');if(o)setTimeout(()=>inp.focus(),50)}
fab.onclick=()=>toggle(box.hidden);$('#chatX').onclick=()=>toggle(false);
form.addEventListener('submit',e=>{e.preventDefault();const v=inp.value;inp.value='';ask(v)});
})();
