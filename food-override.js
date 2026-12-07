/* CALMA food menu reactivated 2026-10-19: 12 approved items, previous photos reused. */
(() => {
  const categories = [
["sandwiches","Sandwiches","الساندويشات"],
["salads","Salads","السلطات"],
["pasta","Appetizers","المقبلات"],
    [
        "meals",
        "Meals",
        "الوجبات"
    ],
    [
        "fries",
        "Fries",
        "البطاطا"
    ],
    [
        "nuggets",
        "Nuggets",
        "الناجتس"
    ]
];
  // [group, English name, Arabic name, JOD price, meal alternative, previous photo names, previous fallback photo]
  const items = [
["sandwiches","Turkey & Cheese Sandwich","ساندويش تيركي وجبنة","2.50",null,[],"assets/turkey-white.webp"],
["sandwiches","Turkey & Cheese Sandwich – Brown Bread","ساندويش تيركي وجبنة خبز أسمر","3.50",null,[],"assets/turkey-brown.webp"],
["sandwiches","Halloumi Sandwich","ساندويش حلوم","2.50",null,[],"assets/halloumi-white.webp"],
["sandwiches","Halloumi Sandwich – Brown Bread","ساندويش حلوم خبز أسمر","3.25",null,[],"assets/halloumi-brown.webp"],
["salads","Pasta Salad","سلطة باستا","2.50",null,[],"assets/pasta-salad.webp"],
["salads","Vegetable & Nut Salad with Halloumi","سلطة الخضار والمكسرات بالحلوم","2.50",null,[],"data:image/webp;base64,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"],
["pasta","Yalanji (Stuffed Grape Leaves)","يلانجي محشي","2.50",null,[],"assets/yalanji.webp"],
    [
        "meals",
        "Beef Burger Meal",
        "وجبة برغر لحمة",
        "4.50",
        null,
        [
            "Classic Burger",
            "Classic Beef Burger",
            "Double Burger",
            "Cheese Burger"
        ]
    ],
    [
        "meals",
        "Chicken Burger Meal",
        "وجبة برغر دجاج",
        "4.50",
        null,
        [
            "Chicken Burger",
            "Crispy Chicken",
            "Classic Crispy Chicken Sandwich",
            "Chicken Toast"
        ]
    ],
    [
        "meals",
        "Chicken Tenders Meal",
        "وجبة تندر",
        "4.50",
        null,
        [
            "Chicken Tenders Plate",
            "Chicken Tenders",
            "Tenders"
        ],
        "https://images.pexels.com/photos/37228290/pexels-photo-37228290/free-photo-of-crispy-chicken-tenders-and-fries-with-sauces.jpeg?auto=compress&fit=crop&w=420&h=420"
    ],
    [
        "meals",
        "Zinger Meal",
        "وجبة زنجر",
        "4.50",
        null,
        [
            "Zinger",
            "Spicy Chicken",
            "Spicy Crispy Chicken Sandwich",
            "Crispy Chicken"
        ]
    ],
    [
        "fries",
        "French Fries",
        "بطاطا عادية",
        "2.00",
        null,
        [
            "French Fries",
            "Fries"
        ],
        "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=420&auto=format&fit=crop&q=75"
    ],
    [
        "fries",
        "Potato Wedges",
        "بطاطا ويجز",
        "2.25",
        null,
        [
            "Potato Wedges",
            "Wedges"
        ],
        "https://images.unsplash.com/photo-1773848948025-275cc700d34a?auto=format&fit=crop&w=420&q=75"
    ],
    [
        "fries",
        "Curly Fries",
        "بطاطا كيرلي",
        "2.50",
        null,
        [
            "Curly Fries",
            "Curly Potatoes",
            "Curly Wedges",
            "Curly"
        ],
        "assets/category-foodmenu.webp"
    ],
    [
        "nuggets",
        "Chicken Nuggets (6 Pieces)",
        "ناجتس دجاج 6 حبات",
        "2.25",
        null,
        [
            "Nuggets",
            "Chicken Nuggets"
        ],
        "https://images.unsplash.com/photo-1696265498747-efc4c0dd7b98?auto=format&fit=crop&w=420&q=75"
    ],
    [
        "nuggets",
        "Chicken Nuggets (9 Pieces)",
        "ناجتس دجاج 9 حبات",
        "3.25",
        null,
        [
            "Nuggets",
            "Chicken Nuggets"
        ],
        "https://images.unsplash.com/photo-1696265498747-efc4c0dd7b98?auto=format&fit=crop&w=420&q=75"
    ]

];
  const norm = value => (value||'').toLowerCase().trim().replace(/\s+/g,' ');
  const originalCards = [...document.querySelectorAll('article.product-card[data-menu-name]')];
  const photos = new Map(originalCards.map(card=>[norm(card.dataset.menuName),card.querySelector('img')]));
  const findImage = keys => keys.map(key=>photos.get(norm(key))).find(Boolean);
  const clue = ['Classic Flat','Truffle Flat','Classic Burger','Chicken Toast','Beef Wrap','Chicken Wrap'].map(key=>originalCards.find(card=>norm(card.dataset.menuName)===norm(key))).find(Boolean);
  let root = document.getElementById('foodMenu') || document.getElementById('foodSection') || document.getElementById('food-menu') || document.getElementById('food');
  if(!root && clue) {
    for(let ancestor=clue.parentElement;ancestor&&ancestor!==document.body;ancestor=ancestor.parentElement){
      const matches=[...ancestor.querySelectorAll('article.product-card[data-menu-name]')];
      const foodCount=matches.filter(card=>/flat|burger|chicken|wrap|tender/i.test(card.dataset.menuName)).length;
      if(ancestor.tagName==='SECTION' && foodCount>=5 && matches.length<=90){root=ancestor;break;}
    }
    if(!root) root=clue.closest('section');
  }
  if(!root){console.error('Calma food: existing food section not located');return;}
  const style=document.createElement('style');
  style.textContent="\n.calma-food {color:#3c3029;}\n.calma-food .cf-title {font:700 clamp(27px,4vw,34px)/1.3 Arial,sans-serif;color:#241d17;margin:18px 0 4px;}\n.calma-food .cf-title-ar {font-size:16px;color:#927361;margin:0 0 22px;text-align:right;}\n.calma-food .cf-group {margin-bottom:30px;}\n.calma-food .cf-group > h3 {font-size:21px;line-height:1.3;font-weight:700;color:#36281f;margin:14px 0 13px;}\n.calma-food .cf-group > h3 span {display:block;font-size:15px;line-height:1.6;font-weight:400;color:#8c6c57;margin-top:2px;text-align:right;}\n.calma-food .cf-grid {background:#fff;border:1px solid #eadbcf;border-radius:22px;overflow:hidden;padding:0 19px;}\n.calma-food .cf-card {display:grid;grid-template-columns:104px minmax(0,1fr) 156px;gap:17px;align-items:center;min-width:0;padding:19px 0;border-bottom:1px solid #ede0d7;}\n.calma-food .cf-card:last-child {border-bottom:0;}\n.calma-food .cf-img {display:block;width:104px;height:104px;border-radius:15px;object-fit:cover;background:#f6eee8;}\n.calma-food .cf-name {margin:0;min-width:0;text-align:left;font:700 16px/1.45 Arial,sans-serif;color:#241c16;overflow-wrap:break-word;}\n.calma-food .cf-name span {display:block;direction:rtl;text-align:left;font:400 15px/1.5 Tajawal,Arial,sans-serif;color:#926b50;margin-top:6px;}\n.calma-food .cf-prices {min-width:0;display:flex;flex-direction:column;gap:7px;direction:ltr;}\n.calma-food .cf-price {min-width:0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;border:1px solid #eee0d5;background:#fbf8f5;border-radius:10px;margin:0;box-sizing:border-box;}\n.calma-food .cf-price-label {display:block;font-size:11px;font-weight:500;line-height:1.25;color:#876954;white-space:normal;order:0;}\n.calma-food .cf-amount {display:flex;align-items:baseline;gap:4px;white-space:nowrap;order:1;}\n.calma-food .cf-amount strong {font:700 17px/1.2 Arial,sans-serif;color:#63452f;font-variant-numeric:tabular-nums;}\n.calma-food .cf-amount small {font:400 10px/1 Arial,sans-serif;color:#977663;}\n.calma-food .cf-price-only {justify-content:flex-end;background:transparent;border-color:transparent;padding-right:0;}\n@media(max-width:820px) {\n  .calma-food .cf-grid {padding:0 17px;}\n  .calma-food .cf-card {grid-template-columns:100px minmax(0,1fr);column-gap:16px;row-gap:10px;padding:17px 0;}\n  .calma-food .cf-img {width:100px;height:100px;grid-row:1 / span 2;align-self:start;}\n  .calma-food .cf-prices {grid-column:2;grid-row:2;flex-direction:row;flex-wrap:wrap;gap:8px;}\n  .calma-food .cf-price {flex:0 1 auto;min-width:104px;gap:7px;padding:7px 10px;}\n  .calma-food .cf-price-only {min-width:105px;justify-content:flex-start;padding-left:0;}\n}\n@media(max-width:480px) {\n  .calma-food .cf-grid {padding:0 12px;border-radius:17px;}\n  .calma-food .cf-card {grid-template-columns:78px minmax(0,1fr);column-gap:11px;row-gap:8px;padding:14px 0;}\n  .calma-food .cf-img {width:78px;height:78px;border-radius:11px;}\n  .calma-food .cf-name {font-size:14px;line-height:1.4;}\n  .calma-food .cf-name span {font-size:13px;margin-top:3px;}\n  .calma-food .cf-prices {gap:6px;}\n  .calma-food .cf-price {padding:6px 8px;min-width:90px;gap:5px;}\n  .calma-food .cf-price-label {font-size:10px;}\n  .calma-food .cf-amount strong {font-size:15px;}\n  .calma-food .cf-amount small {font-size:9px;}\n}";
  document.head.append(style);
  const create=(tag,cl,text)=>{const el=document.createElement(tag);if(cl)el.className=cl;if(text!==undefined)el.textContent=text;return el;};
  const fragment=document.createDocumentFragment();
  fragment.append(create('h2','cf-title','Food Menu'));
  const sub=create('p','cf-title-ar','قائمة الطعام');
  sub.lang='ar';sub.dir='rtl';fragment.append(sub);
  // Temporarily hide these categories; retain all products, prices and images for later reactivation.
  const hiddenCategories = new Set();
  const hiddenItems = new Set();
  for(const [cat,title,arTitle] of categories){
    if(hiddenCategories.has(cat)) continue;
    const group=create('div','cf-group');
    const heading=create('h3','',title);
    const label=create('span','',arTitle);label.lang='ar';label.dir='rtl';
    heading.append(label);
    group.append(heading);
    const grid=create('div','cf-grid');
    for(const [kind,en,ar,price,meal,imageNames,fallback] of items.filter(item=>item[0]===cat && !hiddenItems.has(item[1]))){
      const card=create('article','product-card cf-card');
      card.dataset.menuName=en;
      const image=create('img','product-image cf-img');
      image.alt=ar+' | '+en;image.loading='lazy';
      const orig=findImage(imageNames);
      const fromOld=orig&&(orig.getAttribute('src')||orig.getAttribute('data-src'));
      // Plate dishes must show food on plates, not the old branded takeaway boxes.
      image.src=(kind==='sandwiches' || kind==='pasta' || en==='Chicken Tenders Meal') && fallback ? fallback : (fromOld||fallback||'assets/category-foodmenu.webp');
      image.onerror=()=>{image.onerror=null;image.src='assets/category-foodmenu.webp';};
      const name=create('h4','cf-name',en);
      const nameAr=create('span','', '('+ar+')');nameAr.lang='ar';nameAr.dir='rtl';name.append(nameAr);
      if(en==='Pasta Salad'){
        const desc=create('span','','Lettuce, cucumber, black olives, corn & Doritos');desc.lang='en';desc.dir='ltr';desc.style.cssText='direction:ltr;font-size:12px;color:#806b5d;font-weight:400';
        const descAr=create('span','','خس، خيار، زيتون أسود، ذرة ودوريتوس');descAr.lang='ar';descAr.dir='rtl';descAr.style.cssText='font-size:12px;color:#806b5d;font-weight:400';name.append(desc,descAr);
      }
      const prices=create('div','cf-prices');prices.dir='ltr';
      const line=(amount,desc)=>{
        const block=create('div','cf-price'+(desc?'':' cf-price-only'));
        if(desc){
          block.append(create('span','cf-price-label',desc==='Sandwich'?'Sandwich':'Meal'));
        }
        const amountBox=create('div','cf-amount');
        amountBox.append(create('strong','',amount),create('small','','JOD'));
        block.append(amountBox);
        return block;
      };
      prices.append(line(price,meal?'Sandwich':null));
      if(en==='Pasta Salad'){
        const chicken=create('div','cf-chicken-addon');
        chicken.style.cssText='width:100%;box-sizing:border-box;text-align:right;font:400 12px/1.5 Tajawal,Arial,sans-serif;color:#806b5d;padding:0 0 2px';
        const english=create('div','','With chicken +2.00 JOD');english.lang='en';english.dir='ltr';
        const arabic=create('div','','مع دجاج +2 دينار');arabic.lang='ar';arabic.dir='rtl';
        chicken.append(english,arabic);prices.append(chicken);
        const tuna=create('div','cf-chicken-addon');
        tuna.style.cssText=chicken.style.cssText;
        const tunaEn=create('div','','With tuna +1.50 JOD');tunaEn.lang='en';tunaEn.dir='ltr';
        const tunaAr=create('div','','مع تونا +1.5 دينار');tunaAr.lang='ar';tunaAr.dir='rtl';
        tuna.append(tunaEn,tunaAr);prices.append(tuna);
      }
      if(meal)prices.append(line(meal,'Meal'));
      card.append(image,name,prices);
      grid.append(card);
    }
    group.append(grid);fragment.append(group);
  }
  root.replaceChildren(fragment);
  root.classList.add('calma-food');
  root.dataset.calmaFoodUpdated='true';
  console.info('Calma: '+items.length+' approved food options added');
})();