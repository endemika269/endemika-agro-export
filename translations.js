/* ENDEMIKA multilingual interface: local translations, no network calls. */
(function(){
 const languages=['en','fr','de','es','ar','zh-CN'];
 const labels={en:'English',fr:'Français',de:'Deutsch',es:'Español',ar:'العربية','zh-CN':'中文'};
 const dictionary={
  "Home": ["Accueil","Startseite","Inicio","الرئيسية","首页"],
  "Products": ["Produits","Produkte","Productos","المنتجات","产品"],
  "Product details": ["Détails des produits","Produktdetails","Detalles de productos","تفاصيل المنتجات","产品详情"],
  "Essential oils": ["Huiles essentielles","Ätherische Öle","Aceites esenciales","الزيوت العطرية","精油"],
  "Livestock": ["Bétail","Nutztiere","Ganadería","الثروة الحيوانية","牲畜"],
  "About us": ["À propos","Über uns","Sobre nosotros","من نحن","关于我们"],
  "Our approach": ["Notre approche","Unser Ansatz","Nuestro enfoque","نهجنا","我们的方法"],
  "Language": ["Langue","Sprache","Idioma","اللغة","语言"],
  "English": ["Anglais","Englisch","Inglés","الإنجليزية","英语"],
  "Français": ["Français","Französisch","Francés","الفرنسية","法语"],
  "Deutsch": ["Allemand","Deutsch","Alemán","الألمانية","德语"],
  "Español": ["Espagnol","Spanisch","Español","الإسبانية","西班牙语"],
  "العربية": ["Arabe","Arabisch","Árabe","العربية","阿拉伯语"],
  "中文": ["Chinois","Chinesisch","Chino","الصينية","中文"],
  "Request a quote ↗": ["Demander un devis ↗","Angebot anfordern ↗","Solicitar cotización ↗","طلب عرض سعر ↗","索取报价 ↗"],
  "Become a partner ↗": ["Devenir partenaire ↗","Partner werden ↗","Convertirse en socio ↗","كن شريكًا ↗","成为合作伙伴 ↗"],
  "Rooted in Madagascar · Connected to the world": ["Ancrés à Madagascar · Connectés au monde","In Madagaskar verwurzelt · Mit der Welt verbunden","Con raíces en Madagascar · Conectados con el mundo","جذورنا في مدغشقر · واتصالنا بالعالم","立足马达加斯加 · 连通世界"],
  "Exceptional origins.": ["Des origines exceptionnelles.","Außergewöhnliche Herkunft.","Orígenes excepcionales.","مصادر استثنائية.","卓越的原产地。"],
  "Global opportunity.": ["Des opportunités mondiales.","Globale Chancen.","Oportunidades globales.","فرص عالمية.","全球机遇。"],
  "Explore our products": ["Découvrir nos produits","Unsere Produkte entdecken","Explorar nuestros productos","استكشف منتجاتنا","探索我们的产品"],
  "Talk to our team": ["Parler à notre équipe","Sprechen Sie mit unserem Team","Hablar con nuestro equipo","تواصل مع فريقنا","联系我们的团队"],
  "Who we are": ["Qui sommes-nous","Wer wir sind","Quiénes somos","من نحن","我们是谁"],
  "A bridge between producers and buyers.": ["Un pont entre producteurs et acheteurs.","Eine Brücke zwischen Erzeugern und Käufern.","Un puente entre productores y compradores.","جسر بين المنتجين والمشترين.","连接生产者与买家的桥梁。"],
  "Our product range": ["Notre gamme de produits","Unser Produktsortiment","Nuestra gama de productos","مجموعة منتجاتنا","我们的产品系列"],
  "From the land of Madagascar.": ["Des terres de Madagascar.","Aus dem Land Madagaskar.","De la tierra de Madagascar.","من أرض مدغشقر.","来自马达加斯加的土地。"],
  "Vanilla": ["Vanille","Vanille","Vainilla","الفانيليا","香草"],
  "Cacao": ["Cacao","Kakao","Cacao","الكاكاو","可可"],
  "Coffee": ["Café","Kaffee","Café","القهوة","咖啡"],
  "Cloves": ["Girofle","Gewürznelken","Clavo","القرنفل","丁香"],
  "Pepper": ["Poivre","Pfeffer","Pimienta","الفلفل","胡椒"],
  "Lychee": ["Litchi","Litschi","Lichi","الليتشي","荔枝"],
  "Star anise": ["Anis étoilé","Sternanis","Anís estrellado","اليانسون النجمي","八角"],
  "Cinnamon": ["Cannelle","Zimt","Canela","القرفة","肉桂"],
  "White beans – Lingot Blanc": ["Haricots blancs – Lingot Blanc","Weiße Bohnen – Lingot Blanc","Alubias blancas – Lingot Blanc","فاصوليا بيضاء – لينغو بلان","白芸豆 – Lingot Blanc"],
  "Kabaro – Pois du Cap": ["Kabaro – Pois du Cap","Kabaro – Pois du Cap","Kabaro – Pois du Cap","كابارو – Pois du Cap","Kabaro – Pois du Cap"],
  "ENDEMIKA SARL connects international buyers with agricultural products sourced in Madagascar. We bring local origins closer to global markets through focused sourcing and export coordination.": ["ENDEMIKA SARL met en relation les acheteurs internationaux avec des produits agricoles issus de Madagascar. Nous rapprochons les producteurs locaux des marchés mondiaux grâce à un approvisionnement ciblé et à la coordination des exportations.","ENDEMIKA SARL verbindet internationale Käufer mit Agrarprodukten aus Madagaskar. Durch gezielte Beschaffung und Exportkoordination bringen wir lokale Herkunft näher an globale Märkte.","ENDEMIKA SARL conecta a compradores internacionales con productos agrícolas de Madagascar. Acercamos los orígenes locales a los mercados mundiales mediante abastecimiento especializado y coordinación de exportaciones.","تربط ENDEMIKA SARL المشترين الدوليين بالمنتجات الزراعية من مدغشقر. ونعمل على تقريب المصادر المحلية من الأسواق العالمية من خلال التوريد المتخصص وتنسيق الصادرات.","ENDEMIKA SARL 将国际买家与来自马达加斯加的农产品联系起来。我们通过专业采购和出口协调，让本地产品更贴近全球市场。"],
  "Madagascar vanilla pods for professional buyers.": ["Gousses de vanille de Madagascar destinées aux acheteurs professionnels.","Vanilleschoten aus Madagaskar für gewerbliche Abnehmer.","Vainas de vainilla de Madagascar para compradores profesionales.","قرون فانيليا من مدغشقر للمشترين المحترفين.","面向专业买家的马达加斯加香草荚。"],
  "Cacao beans, with fermentation and drying specifications.": ["Fèves de cacao, avec spécifications de fermentation et de séchage.","Kakaobohnen mit Angaben zu Fermentation und Trocknung.","Granos de cacao con especificaciones de fermentación y secado.","حبوب كاكاو مع مواصفات التخمير والتجفيف.","可可豆，提供发酵和干燥规格。"],
  "Coffee sourced for roasters, importers and traders.": ["Café approvisionné pour torréfacteurs, importateurs et négociants.","Kaffee für Röstereien, Importeure und Händler.","Café para tostadores, importadores y comerciantes.","قهوة مخصصة للمحمصين والمستوردين والتجار.","为烘焙商、进口商和贸易商采购的咖啡。"],
  "Whole cloves and other commercial presentations.": ["Clous de girofle entiers et autres présentations commerciales.","Ganze Gewürznelken und weitere Handelsformen.","Clavos de olor enteros y otras presentaciones comerciales.","قرنفل كامل وأشكال تجارية أخرى.","整粒丁香及其他商业规格。"],
  "Explore product details ↗": ["Voir les détails du produit ↗","Produktdetails ansehen ↗","Ver detalles del producto ↗","استكشف تفاصيل المنتج ↗","查看产品详情 ↗"],
  "Explore essential oils ↗": ["Découvrir les huiles essentielles ↗","Ätherische Öle entdecken ↗","Explorar aceites esenciales ↗","استكشف الزيوت العطرية ↗","探索精油 ↗"],
  "Local knowledge. International outlook.": ["Expertise locale. Vision internationale.","Lokales Wissen. Internationale Perspektive.","Conocimiento local. Visión internacional.","معرفة محلية. رؤية دولية.","本地知识，国际视野。"],
  "How we work": ["Notre méthode de travail","Wie wir arbeiten","Cómo trabajamos","كيف نعمل","我们的工作方式"],
  "A clear path from enquiry to shipment.": ["Un parcours clair, de la demande à l'expédition.","Ein klarer Weg von der Anfrage bis zum Versand.","Un proceso claro desde la consulta hasta el envío.","مسار واضح من الاستفسار إلى الشحن.","从询价到发货，流程清晰。"],
  "Share your requirements": ["Partagez vos besoins","Teilen Sie uns Ihre Anforderungen mit","Comparta sus requisitos","شاركنا متطلباتك","提交您的需求"],
  "Review availability": ["Vérifier la disponibilité","Verfügbarkeit prüfen","Consultar disponibilidad","مراجعة التوفر","确认供应情况"],
  "Confirm the details": ["Confirmer les détails","Einzelheiten bestätigen","Confirmar los detalles","تأكيد التفاصيل","确认细节"],
  "Plan the export": ["Planifier l’exportation","Export planen","Planificar la exportación","تخطيط التصدير","规划出口"],
  "Ready to discuss your next order?": ["Prêt à discuter de votre prochaine commande ?","Möchten Sie Ihre nächste Bestellung besprechen?","¿Listo para hablar de su próximo pedido?","هل ترغب في مناقشة طلبك القادم؟","准备好讨论您的下一笔订单了吗？"],
  "Contact ENDEMIKA SARL": ["Contacter ENDEMIKA SARL","ENDEMIKA SARL kontaktieren","Contactar con ENDEMIKA SARL","تواصل مع ENDEMIKA SARL","联系 ENDEMIKA SARL"],
  "Product information": ["Informations sur le produit","Produktinformationen","Información del producto","معلومات المنتج","产品信息"],
  "Technical specifications": ["Spécifications techniques","Technische Spezifikationen","Especificaciones técnicas","المواصفات الفنية","技术规格"],
  "Product gallery": ["Galerie du produit","Produktgalerie","Galería del producto","معرض المنتج","产品图库"],
  "01 · Product overview": ["01 · Présentation du produit","01 · Produktübersicht","01 · Descripción general del producto","01 · نظرة عامة على المنتج","01 · 产品概览"],
  "About this product": ["À propos de ce produit","Über dieses Produkt","Acerca de este producto","نبذة عن هذا المنتج","关于此产品"],
  "Buyer specification checklist": ["Liste de contrôle des spécifications acheteur","Checkliste der Käuferspezifikationen","Lista de especificaciones para compradores","قائمة مواصفات المشتري","买方规格清单"],
  "From harvest to shipment": ["De la récolte à l’expédition","Von der Ernte bis zum Versand","De la cosecha al envío","من الحصاد إلى الشحن","从收获到发货"],
  "What to include in your request": ["Éléments à inclure dans votre demande","Was Ihre Anfrage enthalten sollte","Qué incluir en su solicitud","ما يجب تضمينه في طلبك","询价时请提供的信息"],
  "Email: endemika.sarl@gmail.com": ["E-mail : endemika.sarl@gmail.com","E-Mail: endemika.sarl@gmail.com","Correo: endemika.sarl@gmail.com","البريد الإلكتروني: endemika.sarl@gmail.com","电子邮件：endemika.sarl@gmail.com"],
  "← Return to homepage": ["← Retour à la page d’accueil","← Zurück zur Startseite","← Volver a la página principal","← العودة إلى الصفحة الرئيسية","← 返回首页"]
 };
 const selector=document.getElementById('site-language');
 const mapIndex={fr:0,de:1,es:2,ar:3,'zh-CN':4};
 function addSelector(){
   let s=document.getElementById('site-language');
   if(!s){const box=document.createElement('div');box.className='language-box';box.style.cssText='position:fixed;z-index:9999;top:12px;right:12px;padding:7px 10px;background:#fff;border:1px solid #ddd;border-radius:8px;box-shadow:0 2px 12px #0002;font:14px sans-serif';const label=document.createElement('label');label.htmlFor='site-language';label.textContent='Language ';s=document.createElement('select');s.id='site-language';s.setAttribute('aria-label','Choose website language');box.append(label,s);document.body.append(box);}
   for(const lang of languages){if(![...s.options].some(o=>o.value===lang)){const o=document.createElement('option');o.value=lang;o.textContent=labels[lang];s.append(o);}}
   s.removeAttribute('onchange');s.addEventListener('change',()=>window.translateSite(s.value));return s;
 }
 const selectorEl=addSelector();
 const textNodes=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while((n=walker.nextNode())){if(!n.nodeValue.trim()||n.parentElement.closest('script,style,noscript,option,select,textarea,input,iframe'))continue;textNodes.push({node:n,source:n.nodeValue});}
 const originalTitle=document.title;
 window.translateSite=function(lang){if(!languages.includes(lang))return;const idx=mapIndex[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.body.dir=lang==='ar'?'rtl':'ltr';for(const item of textNodes){const source=item.source.trim();const translated=idx===undefined?source:(dictionary[source]&&dictionary[source][idx]);item.node.nodeValue=translated?item.source.replace(source,translated):item.source;}
   document.title=idx===undefined?originalTitle:(dictionary[originalTitle]&&dictionary[originalTitle][idx]||originalTitle);
   selectorEl.value=lang;try{localStorage.setItem('endemika-language',lang)}catch(e){}
 };
 let saved='en';try{saved=localStorage.getItem('endemika-language')||'en'}catch(e){};if(!languages.includes(saved))saved='en';window.translateSite(saved);
})();
