// Native catalog studios: task-first layouts, safe provider content and local reading list.
(() => {
const catalogNode=(tag,className='',text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=String(text);return el;};
const catalogURL=value=>{try{const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password?url.href:'';}catch{return '';}};
const catalogUUID=value=>typeof value==='string'&&/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(value);
function catalogStatus(type,text){const el=document.getElementById(type+'-status');if(el)el.textContent=text;}
function catalogMessage(host,title,note=''){host.replaceChildren();const block=catalogNode('div','catalog-empty');block.append(catalogNode('h3','',title));if(note)block.append(catalogNode('p','',note));host.append(block);}
function catalogButton(host,label,action,className='os-btn'){const button=catalogNode('button',className,label);button.type='button';button.addEventListener('click',action);host.append(button);return button;}
function catalogLink(host,label,raw){const url=catalogURL(raw);if(!url)return;const a=catalogNode('a','os-btn',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';host.append(a);return a;}
function catalogImage(raw,alt,className){const image=catalogNode('img',className);image.alt=alt;image.loading='lazy';image.referrerPolicy='no-referrer';const url=catalogURL(raw);if(url)image.src=url;else image.hidden=true;image.addEventListener('error',()=>{image.hidden=true;const note=catalogNode('span','catalog-image-missing','Image unavailable');image.after(note);},{once:true});return image;}
function catalogCard(item,type){
 const card=catalogNode('article','catalog-result');const button=catalogNode('button','catalog-result-open');button.type='button';button.dataset.catalogId=String(item.mal_id||item.url||'');
 button.setAttribute('aria-current',String(document.getElementById(type+'-root')?.dataset.selected===String(item.mal_id)));
 const cover=catalogNode('div','catalog-cover');cover.append(catalogImage(item.images?.jpg?.large_image_url||item.images?.jpg?.image_url,'',''));const copy=catalogNode('div','catalog-result-copy');
 copy.append(catalogNode('h3','',item.title||'Untitled'),catalogNode('p','catalog-note',[item.type,item.year,item.episodes?item.episodes+' episodes':item.chapters?item.chapters+' chapters':'',item.status||item.progress].filter(Boolean).join(' · ')));
 copy.append(catalogNode('p','catalog-result-summary',item.synopsis||'Open for synopsis and details'));
 const score=Number.isFinite(item.score)?'Score '+item.score:'Not rated';copy.append(catalogNode('span','catalog-score',score));button.append(cover,copy);
 button.addEventListener('click',()=>{if(Number.isSafeInteger(item.mal_id)&&item.mal_id>0)os[type+'Open'](item.mal_id);else{const url=catalogURL(item.url);if(url)window.open(url,'_blank','noopener,noreferrer');}});card.append(button);return card;
}
function catalogOpen(type,id){const host=document.getElementById(type+'-detail');if(!host)return;host._request=(host._request||0)+1;const root=document.getElementById(type+'-root');if(root){root.dataset.selected=String(id);for(const button of root.querySelectorAll('[data-catalog-id]'))button.setAttribute('aria-current',String(button.dataset.catalogId===String(id)));}catalogMessage(host,'Loading details…');os.catalogSetView(type,'detail');host.scrollTop=0;return host;}
function catalogSection(article,title){const section=catalogNode('section','catalog-section');section.append(catalogNode('h3','',title));article.append(section);return section;}
function catalogDossier(item,type){
 const article=catalogNode('article','catalog-paper');article.dataset.preserveSurface='';const hero=catalogNode('header','catalog-dossier-heading');
 const cover=catalogImage(item.images?.jpg?.large_image_url||item.images?.jpg?.image_url||item.img,'','catalog-dossier-cover');const text=catalogNode('div');
 text.append(catalogNode('p','catalog-note',[item.type||type,item.status].filter(Boolean).join(' · ')),catalogNode('h2','',item.title||'Untitled'));
 if(item.title_japanese)text.append(catalogNode('p','catalog-note',item.title_japanese));
 const stats=catalogNode('dl','catalog-facts'),pairs=type==='anime'?[['Score',item.score],['Episodes',item.episodes],['Rank',item.rank],['Year',item.year]]:[['Score',item.score],['Chapters',item.chapters],['Volumes',item.volumes],['Rank',item.rank]];
 for(const [label,value]of pairs){const group=catalogNode('div');group.append(catalogNode('dt','',label),catalogNode('dd','',value??'Not listed'));stats.append(group);}
 text.append(stats);const genres=Array.isArray(item.genres)?item.genres.map(g=>g.name).filter(g=>typeof g==='string'):[];if(genres.length)text.append(catalogNode('p','catalog-note',genres.join(' · ')));
 const actions=catalogNode('div','catalog-actions');catalogLink(actions,'MyAnimeList',item.url);text.append(actions);hero.append(cover,text);article.append(hero);
 const synopsis=catalogSection(article,'Synopsis');synopsis.append(catalogNode('p','catalog-synopsis',item.synopsis||'No synopsis provided by the catalog.'));return article;
}
let mangaSaved=null,mangaStorageNote='';
function catalogReadSaved(){
 if(!mangaSaved){try{const raw=JSON.parse(localStorage.getItem('AetherOS_Manga_List')||'[]');if(!Array.isArray(raw))throw Error('Invalid list');mangaSaved=raw.filter(item=>item&&typeof item.title==='string'&&catalogURL(item.url)).slice(0,80);if(mangaSaved.length!==raw.length)mangaStorageNote='Some saved titles could not be restored · original storage unchanged';}catch{mangaSaved=[];mangaStorageNote='Reading list could not be restored · original storage unchanged';}}
 const count=document.getElementById('manga-saved-count');if(count)count.textContent=mangaSaved.length;return mangaSaved;
}
function catalogSave(list){mangaSaved=list;try{localStorage.setItem('AetherOS_Manga_List',JSON.stringify(list));mangaStorageNote='Reading list saved in this browser';}catch{mangaStorageNote='Session-only reading list · browser storage unavailable';}catalogReadSaved();catalogStatus('manga',mangaStorageNote);}
function catalogMangaDossier(item){
 const host=document.getElementById('manga-detail');if(!host)return;const article=catalogDossier(item,'manga'),actions=article.querySelector('.catalog-actions');
 catalogButton(actions,'Find English chapters',()=>os.mangaDexResolve(item.title));const saved=catalogReadSaved().some(saved=>saved.url===item.url),button=catalogButton(actions,saved?'In reading list':'Save to reading list',()=>os.mangaAdd(os._currentMangaObj));button.id='manga-save-title';button.disabled=saved;
 const section=catalogSection(article,'Chapters'),panel=catalogNode('div');panel.id='mangadex-panel';panel.tabIndex=-1;panel.append(catalogNode('p','catalog-note','Find English chapters on MangaDex. Availability and matching editions vary by title.'));section.append(panel);
 const reader=catalogNode('section','catalog-reader');reader.id='manga-reader';reader.tabIndex=-1;reader.setAttribute('aria-label','Manga chapter pages');article.append(reader);host.replaceChildren(article);
}

// AetherOS — Anime Hub, Manga Reader, Retro TV & Reddit Gallery
window.extendOS({
    ytchtv: {
        currentSource: 'embed',
        currentChannelIndex: 0,
        currentVideoIndex: 0,
        channels: [
            { name: 'Lofi Hip Hop 24/7', id: '1', presetVideos: ['jfKfPfyJRdk', '4xDzrJKXOOY'] },
            { name: 'Synthwave Radio', id: '2', presetVideos: ['4xDzrJKXOOY', 'MVPTGnggS-Y'] },
            { name: 'NASA Live Earth', id: '3', presetVideos: ['xRPjKQtRXR8', '21X5lGlDOfg'] },
            { name: 'DW World News', id: '4', presetVideos: ['LuKwFajn37U'] },
            { name: 'Sky News Live', id: '5', presetVideos: ['YDvsBbKfLPA'] },
            { name: 'Tokyo Live Camera', id: '6', presetVideos: ['DjdUEyjx8GM'] },
            { name: 'Namib Desert Oasis', id: '7', presetVideos: ['ydYDqZQpim8'] },
            { name: 'Ocean Jellyfish Cam', id: '8', presetVideos: ['N609loYkFJo'] },
            { name: 'Chillhop Beats', id: '9', presetVideos: ['5yx6BWlEVcY'] },
            { name: 'Jazz Cafe Stream', id: '10', presetVideos: ['Dx5qFachd3A'] }
        ]
    },

    initYtchtv: () => {
        os.ytchtvRenderChannels();
        os.ytchSwitchSource('embed');
    },

    killYtchtv: () => {
        const iframe = document.getElementById('ytchtv-iframe');
        if (iframe) iframe.src = 'about:blank';
        const embedPlayer = document.getElementById('ytchtv-custom-youtube-player');
        if (embedPlayer) embedPlayer.src = 'about:blank';
    },

    ytchSwitchSource: (srcType) => {
        os.ytchtv.currentSource = srcType;

        const iframe = document.getElementById('ytchtv-iframe');
        const customEmbed = document.getElementById('ytchtv-custom-embed');
        const btnDirect = document.getElementById('ytch-btn-direct');
        const btnProxy = document.getElementById('ytch-btn-proxy');
        const btnEmbed = document.getElementById('ytch-btn-embed');
        const modeLbl = document.getElementById('ytch-mode-lbl');
        const modeLblSub = document.getElementById('ytch-mode-lbl-sub');

        [
            [btnEmbed, 'embed'],
            [btnDirect, 'direct'],
            [btnProxy, 'proxy']
        ].forEach(([btn, key]) => {
            if (btn) btn.className = `os-seg-btn hover-target cursor-none ${srcType === key ? 'active' : ''}`;
        });

        os.ytchtvTriggerStatic();

        if (srcType === 'direct') {
            if (iframe) { iframe.classList.remove('hidden'); iframe.style.display = 'block'; iframe.src = 'https://ytch.tv'; }
            if (customEmbed) customEmbed.style.display = 'none';
            if (modeLbl) modeLbl.innerText = 'YTCH.TV';
            if (modeLblSub) modeLblSub.innerText = 'YTCH.TV';
        } else if (srcType === 'proxy') {
            if (iframe) { iframe.classList.remove('hidden'); iframe.style.display = 'block'; iframe.src = 'https://ytch.xyz'; }
            if (customEmbed) customEmbed.style.display = 'none';
            if (modeLbl) modeLbl.innerText = 'YTCH Mirror';
            if (modeLblSub) modeLblSub.innerText = 'Mirror';
        } else {
            if (iframe) { iframe.style.display = 'none'; iframe.src = 'about:blank'; }
            if (customEmbed) customEmbed.style.display = 'flex';
            if (modeLbl) modeLbl.innerText = 'Curated Channels';
            if (modeLblSub) modeLblSub.innerText = 'YouTube';
            os.ytchtvTuneCustomChannel();
        }
    },

    ytchtvTriggerStatic: () => {
        const staticEl = document.getElementById('ytchtv-static');
        if (!staticEl) return;
        staticEl.style.opacity = '0.75';
        if (window.gsap) {
            gsap.fromTo(staticEl,
                { backgroundPosition: '0px 0px' },
                { backgroundPosition: '100px 100px', duration: 0.12, repeat: 2, ease: 'none', onComplete: () => { staticEl.style.opacity = '0'; } }
            );
        } else {
            setTimeout(() => { staticEl.style.opacity = '0'; }, 240);
        }
    },

    ytchtvRenderChannels: () => {
        const container = document.getElementById('ytchtv-channels-list');
        if (!container) return;

        container.innerHTML = os.ytchtv.channels.map((ch, idx) => {
            const isActive = idx === os.ytchtv.currentChannelIndex;
            return `
                <button type="button" onclick="os.ytchtvTuneChannel(${idx})"
                    class="w-full px-2.5 py-1.5 rounded-lg text-left flex items-center justify-between cursor-none hover-target transition-colors ${isActive ? 'bg-white/12 text-white font-semibold' : 'text-gray-400 hover:text-white hover:bg-white/[0.05]'}">
                    <span class="truncate text-[11px]"><span class="font-mono text-gray-500 mr-1">${String(idx + 1).padStart(2, '0')}</span>${os._html(ch.name)}</span>
                    <i data-lucide="play" class="w-3 h-3 shrink-0 ${isActive ? 'opacity-100 text-sky-300' : 'opacity-0'}"></i>
                </button>`;
        }).join('');

        if (window.lucide) lucide.createIcons({ root: container });
    },

    ytchtvTuneChannel: (idx) => {
        os.ytchtv.currentChannelIndex = idx;
        os.ytchtv.currentVideoIndex = 0;

        if (os.ytchtv.currentSource !== 'embed') {
            os.ytchSwitchSource('embed');
            return;
        }

        os.ytchtvTriggerStatic();
        os.ytchtvRenderChannels();

        const degrees = idx * (360 / os.ytchtv.channels.length);
        const dialHand = document.getElementById('ytchtv-dial-hand');
        if (dialHand) dialHand.style.transform = `rotate(${degrees}deg)`;

        const activeChLbl = document.getElementById('ytch-active-ch-lbl');
        if (activeChLbl) activeChLbl.innerText = `CH ${String(idx + 1).padStart(2, '0')}`;

        os.ytchtvTuneCustomChannel();
    },

    ytchtvTuneCustomChannel: (overrideVideoId = '', overrideTitle = '') => {
        const ch = os.ytchtv.channels[os.ytchtv.currentChannelIndex] || os.ytchtv.channels[0];
        const videoId = overrideVideoId || ch.presetVideos[os.ytchtv.currentVideoIndex % ch.presetVideos.length];

        const customPlayer = document.getElementById('ytchtv-custom-youtube-player');
        const chanNum = document.getElementById('ytchtv-custom-chan-num');
        const chanName = document.getElementById('ytchtv-custom-chan-name');
        const videoIdEl = document.getElementById('ytchtv-custom-video-id');

        if (chanNum) chanNum.innerText = overrideVideoId ? 'CUSTOM' : `CH ${String(os.ytchtv.currentChannelIndex + 1).padStart(2, '0')}`;
        if (chanName) chanName.innerText = overrideTitle || ch.name;
        if (videoIdEl) videoIdEl.innerText = videoId;

        if (customPlayer) {
            customPlayer.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&controls=1&rel=0&modestbranding=1`;
        }
    },

    ytchtvPlayCustomUrl: (raw) => {
        const str = String(raw || '').trim();
        if (!str) return;
        let vid = '';
        const match = str.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
        if (match) vid = match[1];
        else if (/^[A-Za-z0-9_-]{11}$/.test(str)) vid = str;
        if (!vid) {
            if (window.Notifications) Notifications.push('Retro TV', 'Enter a valid YouTube URL or 11-character Video ID.');
            return;
        }
        if (os.ytchtv.currentSource !== 'embed') os.ytchSwitchSource('embed');
        os.ytchtvTriggerStatic();
        os.ytchtvTuneCustomChannel(vid, 'Custom YouTube Stream');
    },

    ytchtvNextChannel: () => {
        const nextIdx = (os.ytchtv.currentChannelIndex + 1) % os.ytchtv.channels.length;
        os.ytchtvTuneChannel(nextIdx);
    },

    ytchtvPrevChannel: () => {
        const prevIdx = (os.ytchtv.currentChannelIndex - 1 + os.ytchtv.channels.length) % os.ytchtv.channels.length;
        os.ytchtvTuneChannel(prevIdx);
    },

    ytchtvCopyVideoId: () => {
        const videoIdEl = document.getElementById('ytchtv-custom-video-id');
        if (videoIdEl && videoIdEl.innerText !== '--') {
            if(!navigator.clipboard){window.Notifications?.push('Retro TV','Clipboard unavailable. Copy the video ID manually.');return;}
            navigator.clipboard.writeText(`https://youtu.be/${videoIdEl.innerText}`).then(()=>window.Notifications?.push('Retro TV','YouTube URL copied.'),()=>window.Notifications?.push('Retro TV','Clipboard permission denied. Copy the video ID manually.'));
        }
    },

    catalogSetView: (type,view) => {if(!['anime','manga'].includes(type))return;window.AetherSplitView?.show(type+'-root',view,type+(view==='list'?'-results':'-detail'));},
    catalogFeed: async (type,feed,query='') => {
        const el=document.getElementById(type+'-results');if(!el)return;
        const request=el._request=(el._request||0)+1;os.catalogSetCollection(type,feed);
        const paths={airing:'top/anime?filter=airing&limit=18',season:'seasons/now?sfw=true&limit=18',recommendations:'recommendations/anime',top:'top/manga?limit=18',search:type+'?q='+encodeURIComponent(query)+'&sfw=true&limit=20'};
        if(!paths[feed])return;
        catalogMessage(el,'Loading catalog…');el.setAttribute('aria-busy','true');catalogStatus(type,'Loading '+(feed==='search'?'search results':feed)+'…');
        try{
            const result=await os._fetchJson('https://api.jikan.moe/v4/'+paths[feed]);if(request!==el._request||!el.isConnected)return;
            if(!Array.isArray(result.data))throw Error('Unexpected catalog response');
            let items=result.data;if(feed==='recommendations')items=items.flatMap(item=>Array.isArray(item.entry)?item.entry:[]);
            items=items.filter(item=>Number.isSafeInteger(item?.mal_id)&&item.mal_id>0&&typeof item.title==='string').slice(0,30);
            el.replaceChildren();const ids=new Set();for(const item of items){if(ids.has(item.mal_id))continue;ids.add(item.mal_id);el.append(catalogCard(item,type));}
            if(!ids.size)catalogMessage(el,'No matching titles','Try another keyword or collection.');
            const count=document.getElementById(type+'-result-count');if(count)count.textContent=ids.size+' titles';catalogStatus(type,'Jikan catalog · '+ids.size+' titles');
        }catch(error){if(request!==el._request||!el.isConnected)return;catalogMessage(el,'Catalog unavailable',error.message+'. Retry the search or choose a collection.');catalogStatus(type,'Could not load catalog');}
        finally{if(request===el._request)el.setAttribute('aria-busy','false');}
    },
    catalogSetCollection: (type,feed) => {
        const root=document.getElementById(type+'-root');if(root){root.dataset.collection=feed;for(const button of root.querySelectorAll('[data-catalog-feed]'))button.setAttribute('aria-pressed',String(button.dataset.catalogFeed===feed));}
        window.AetherSplitView?.show(type+'-root','list');
    },
    animeTrending: ()=>os.catalogFeed('anime','airing'),
    animeSeasonal: ()=>os.catalogFeed('anime','season'),
    animeRecommendations: ()=>os.catalogFeed('anime','recommendations'),
    animeSearch: ()=>{const q=document.getElementById('anime-search')?.value.trim();if(q)return os.catalogFeed('anime','search',q);},
    animeOpen: async id => {
        if(!Number.isSafeInteger(id)||id<=0)return;const el=catalogOpen('anime',id);if(!el)return;const request=el._request;
        try{
            const [full,episodes,streams]=await Promise.allSettled([os._fetchJson(`https://api.jikan.moe/v4/anime/${id}/full`),os._fetchJson(`https://api.jikan.moe/v4/anime/${id}/episodes?page=1`),os._fetchJson(`https://api.jikan.moe/v4/anime/${id}/streaming`)]);
            if(request!==el._request||!el.isConnected)return;const item=full.value?.data;if(!item||typeof item.title!=='string')throw Error('No anime details returned');
            const article=catalogDossier(item,'anime');el.replaceChildren(article);
            const actions=article.querySelector('.catalog-actions');const youtube=item.trailer?.youtube_id||String(item.trailer?.embed_url||'').match(/^https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})(?:[?]|$)/)?.[1];
            if(typeof youtube==='string'&&/^[\w-]{11}$/.test(youtube))catalogButton(actions,'Watch trailer',()=>os.animePlayTrailer('https://www.youtube-nocookie.com/embed/'+youtube));
            const player=catalogNode('div','catalog-player');player.id='anime-player';article.append(player);
            const official=catalogSection(article,'Streaming & episodes');
            const links=catalogNode('div','catalog-actions');official.append(links);
            const providers=Array.isArray(streams.value?.data)?streams.value.data:[];for(const stream of providers.slice(0,30))catalogLink(links,stream.name||'Streaming provider',stream.url);
            if(!links.children.length)official.append(catalogNode('p','catalog-note',streams.status==='rejected'?'Streaming provider lookup unavailable.':'No official streaming links listed.'));
            const eps=Array.isArray(episodes.value?.data)?episodes.value.data:[];
            if(eps.length){const list=catalogNode('ol','catalog-episodes');for(const ep of eps.slice(0,20)){const li=catalogNode('li');li.append(catalogNode('span','catalog-note','Episode '+String(ep.mal_id??'—')),catalogNode('span','',ep.title||'Untitled'));list.append(li);}official.append(list,catalogNode('p','catalog-note','First '+Math.min(eps.length,20)+' episodes from the provider’s first page'));}
            else official.append(catalogNode('p','catalog-note',episodes.status==='rejected'?'Episode lookup unavailable.':'No episode records listed.'));
            catalogStatus('anime',item.title);
        }catch(error){if(request!==el._request||!el.isConnected)return;catalogMessage(el,'Details unavailable',error.message+'. Select this title to retry.');catalogStatus('anime','Could not load details');}
    },
    animePlayTrailer: url => {
        let parsed;try{parsed=new URL(url);}catch{return;}
        if(!['www.youtube.com','www.youtube-nocookie.com'].includes(parsed.hostname)||parsed.protocol!=='https:'||!/^\/embed\/[\w-]{11}$/.test(parsed.pathname))return;
        const host=document.getElementById('anime-player');if(!host)return;const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com'+parsed.pathname+'?autoplay=1&rel=0';iframe.title='Anime trailer on YouTube';iframe.allow='autoplay; encrypted-media; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';host.replaceChildren(iframe);iframe.focus({preventScroll:true});
    },
    initManga: ()=>catalogReadSaved().length?os.mangaRenderList():os.mangaTrending(),
    mangaTrending: ()=>os.catalogFeed('manga','top'),
    mangaSearch: ()=>{const q=document.getElementById('manga-search')?.value.trim();if(q)return os.catalogFeed('manga','search',q);},
    mangaOpen: async id => {
        if(!Number.isSafeInteger(id)||id<=0)return;const el=catalogOpen('manga',id);if(!el)return;const request=el._request;
        try{const result=await os._fetchJson(`https://api.jikan.moe/v4/manga/${id}/full`);if(request!==el._request||!el.isConnected)return;
            const item=result.data;if(!item||typeof item.title!=='string')throw Error('No manga details returned');
            os._currentMangaObj={title:item.title,url:catalogURL(item.url),img:catalogURL(item.images?.jpg?.large_image_url||item.images?.jpg?.image_url),score:Number.isFinite(item.score)?item.score:'',mal_id:id};
            catalogMangaDossier(item);catalogStatus('manga',item.title);
        }catch(error){if(request!==el._request||!el.isConnected)return;catalogMessage(el,'Details unavailable',error.message+'. Select this title to retry.');catalogStatus('manga','Could not load details');}
    },
    mangaDexResolveByIndex: async index => {
        const item=catalogReadSaved()[index];if(!item)return;
        if(Number.isSafeInteger(item.mal_id))await os.mangaOpen(item.mal_id);else{os._currentMangaObj=item;catalogMangaDossier(item);os.catalogSetView('manga','detail');}
        if(os._currentMangaObj?.title===item.title)return os.mangaDexResolve(item.title);
    },
    mangaDexResolve: async title => {
        const panel=document.getElementById('mangadex-panel');if(!panel)return;const request=panel._request=(panel._request||0)+1;catalogMessage(panel,'Finding English chapters…');
        try{const result=await os._fetchJson('https://api.mangadex.org/manga?limit=8&availableTranslatedLanguage[]=en&title='+encodeURIComponent(title));if(!panel.isConnected||panel._request!==request)return;
            const match=Array.isArray(result.data)?result.data.find(item=>catalogUUID(item.id)):null;if(!match)throw Error('No MangaDex match');
            const feed=await os._fetchJson(`https://api.mangadex.org/manga/${match.id}/feed?translatedLanguage[]=en&order[chapter]=asc&limit=50`);if(!panel.isConnected||panel._request!==request)return;
            const chapters=(Array.isArray(feed.data)?feed.data:[]).filter(ch=>ch.type==='chapter'&&catalogUUID(ch.id));panel.replaceChildren(catalogNode('p','catalog-note','MangaDex match: '+(match.attributes?.title?.en||title)+'. Verify the edition before reading. Showing up to 50 English chapters.'));
            for(const chapter of chapters.slice(0,50))catalogButton(panel,'Chapter '+(chapter.attributes?.chapter||'?')+' · '+(chapter.attributes?.title||'Untitled'),()=>os.mangaReadChapter(chapter.id),'catalog-chapter');
            if(!chapters.length)panel.append(catalogNode('p','catalog-note','No English chapters hosted for this match.'));
        }catch(error){if(panel.isConnected&&panel._request===request)catalogMessage(panel,'Chapters unavailable',error.message+'. Try again or check MangaDex.');}
    },
    mangaReadChapter: async id => {
        if(!catalogUUID(id))return;const reader=document.getElementById('manga-reader');if(!reader)return;const request=reader._request=(reader._request||0)+1;catalogMessage(reader,'Loading chapter pages…');
        try{const result=await os._fetchJson('https://api.mangadex.org/at-home/server/'+id);if(!reader.isConnected||request!==reader._request)return;
            const base=catalogURL(result.baseUrl),hash=result.chapter?.hash,pages=result.chapter?.data;
            if(!base||typeof hash!=='string'||!/^\w+$/.test(hash)||!Array.isArray(pages)||pages.length>200||pages.some(pg=>typeof pg!=='string'||!/^[-\w.]+$/.test(pg)||pg==='..'))throw Error('Unsupported page response');
            reader.replaceChildren();const tools=catalogNode('div','catalog-reader-tools');tools.append(catalogNode('span','',pages.length+' pages'));catalogButton(tools,'Close reader',()=>{reader._request++;reader.replaceChildren();document.getElementById('mangadex-panel')?.focus({preventScroll:true});});reader.append(tools);
            if(!pages.length)reader.append(catalogNode('p','catalog-note','No pages returned for this chapter.'));
            pages.forEach((page,index)=>{const image=catalogImage(base.replace(/\/$/,'')+'/data/'+hash+'/'+encodeURIComponent(page),'Chapter page '+(index+1),'catalog-page');reader.append(image);});reader.focus({preventScroll:true});
        }catch(error){if(reader.isConnected&&request===reader._request)catalogMessage(reader,'Reader unavailable',error.message);}
    },
    mangaAdd: item => {
        if(!item||typeof item.title!=='string'||!catalogURL(item.url))return;const list=catalogReadSaved();if(!list.some(saved=>saved.url===item.url))list.unshift({...item,progress:item.progress||'Reading',added:Date.now()});
        catalogSave(list.slice(0,80));const button=document.getElementById('manga-save-title');if(button){button.textContent='In reading list';button.disabled=true;}if(document.getElementById('manga-root')?.dataset.collection==='saved')os.mangaRenderList();
    },
    mangaRenderList: ()=>{
        const host=document.getElementById('manga-results');if(!host)return;host._request=(host._request||0)+1;os.catalogSetCollection('manga','saved');const list=catalogReadSaved();host.replaceChildren();
        list.forEach((item,index)=>{const card=catalogCard({...item,images:{jpg:{image_url:item.img}}},'manga');const actions=catalogNode('div','catalog-saved-actions');catalogButton(actions,'Chapters',()=>os.mangaDexResolveByIndex(index));catalogButton(actions,'Remove',()=>os.mangaRemove(index));card.append(actions);host.append(card);});
        if(!list.length)catalogMessage(host,'Your reading list is empty','Open a title and choose Save to reading list.');const count=document.getElementById('manga-result-count');if(count)count.textContent=list.length+' saved';catalogStatus('manga',mangaStorageNote||'Reading list stored in this browser');
    },
    mangaRemove: index => {const list=catalogReadSaved();if(!Number.isInteger(index)||index<0||index>=list.length)return;list.splice(index,1);catalogSave(list);os.mangaRenderList();const root=document.getElementById('manga-results');(root?.querySelectorAll('.catalog-saved-actions button')[Math.max(0,index-1)*2+1]||root)?.focus({preventScroll:true});},
    mangaExportList: ()=>{const list=catalogReadSaved(),url=URL.createObjectURL(new Blob([JSON.stringify(list,null,2)],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download='aether-manga-reading-list.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);catalogStatus('manga','Reading-list download requested');},
    mangaClearList: ()=>{if(confirm('Clear manga reading list?')){catalogSave([]);os.mangaRenderList();}},

    memeSource: 'memes',
    memeSort: 'hot',
    memeTimer: null,
    _customSubreddits: [],

    renderMemeButtons: () => {
        const container = document.getElementById('memes-source-buttons');
        if (!container) return;

        const defaultSubs = ['memes', 'earthporn', 'spaceporn', 'cats', 'programmerhumor'];
        const customStr = SystemState.settings.api_custom_subreddits || '';
        const customSubs = customStr.split(',').map((s) => s.trim()).filter(Boolean);
        const allSubs = [...new Set([...defaultSubs, ...customSubs, ...(os._customSubreddits || [])])];

        if (!allSubs.includes(os.memeSource)) {
            os.memeSource = allSubs[0] || 'memes';
        }

        container.innerHTML = allSubs.map((s) => `
            <button type="button" onclick="os.setMemeSource('${os._html(s)}')" id="btn-meme-${os._html(s)}" class="px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-none hover-target transition-colors shrink-0 border ${os.memeSource === s ? 'bg-white/14 text-white border-white/20' : 'bg-white/[0.03] text-gray-400 border-white/[0.06] hover:text-white'}">r/${os._html(s)}</button>
        `).join('');
    },

    setMemeSubreddit: (rawSub) => {
        const sub = String(rawSub || '').trim().replace(/^r\//i, '').replace(/[^A-Za-z0-9_]/g, '');
        if (!sub) return;
        os._customSubreddits = [...new Set([...(os._customSubreddits || []), sub])];
        const inp = document.getElementById('memes-custom-sub');
        if (inp) inp.value = '';
        os.setMemeSource(sub);
    },

    setMemeSort: (sort) => {
        os.memeSort = ['hot', 'top', 'new'].includes(sort) ? sort : 'hot';
        os.fetchMemes();
    },

    setMemeSource: (src) => {
        os.memeSource = src;
        os.renderMemeButtons();
        const container = document.getElementById('memes-container');
        if (container) container.innerHTML = `<div class="col-span-2 text-center text-gray-400 py-10 text-xs">Loading r/${os._html(src)}...</div>`;
        os.fetchMemes();
    },

    openMemeLightbox: (url) => {
        const box = document.getElementById('memes-lightbox');
        const img = document.getElementById('memes-lightbox-img');
        if (!box || !img) return;
        img.src = url;
        box.classList.remove('hidden');
        box.classList.add('flex');
    },

    initMemes: () => {
        os.renderMemeButtons();
        os.fetchMemes();
    },

    killMemes: () => {
        if (os.memeTimer) {
            clearInterval(os.memeTimer);
            os.memeTimer = null;
        }
    },

    fetchMemes: async () => {
        const container = document.getElementById('memes-container');
        if (!container) return;

        const refreshBtn = document.getElementById('btn-meme-refresh');
        const refreshIcon = refreshBtn ? refreshBtn.querySelector('i') : null;
        if (refreshIcon) refreshIcon.classList.add('animate-spin');

        const sort = os.memeSort || 'hot';
        const sortQuery = sort === 'top' ? 'top.json?t=day&limit=36' : `${sort}.json?limit=36`;
        const rawTargetUrl = `https://www.reddit.com/r/${encodeURIComponent(os.memeSource)}/${sortQuery}`;
        const proxyChain = [
            rawTargetUrl,
            `https://corsproxy.io/?url=${encodeURIComponent(rawTargetUrl)}`,
            `https://api.allorigins.win/raw?url=${encodeURIComponent(rawTargetUrl)}`
        ];

        let posts = [];
        let lastErr = '';

        for (const proxyUrl of proxyChain) {
            try {
                const res = await fetch(proxyUrl, { signal: AbortSignal.timeout(7000) });
                if (!res.ok) { lastErr = `HTTP ${res.status}`; continue; }
                const json = await res.json();
                if (json?.data?.children) {
                    posts = json.data.children
                        .map((c) => c.data)
                        .filter((p) => !p.over_18 && !p.is_video && p.url && /\.(jpg|jpeg|png|gif|webp)$/i.test(p.url))
                        .map((p) => ({
                            title: p.title || '',
                            url: p.url,
                            score: p.score || 0,
                            author: p.author || 'reddit',
                            permalink: `https://www.reddit.com${p.permalink || ''}`
                        }));
                    if (posts.length) break;
                }
            } catch (e) { lastErr = e.message; }
        }

        // Fast zero-CORS fallback via Meme-API (D3vd/Meme_Api)
        if (!posts.length) {
            try {
                const res = await fetch(`https://meme-api.com/gimme/${encodeURIComponent(os.memeSource)}/24`, { signal: AbortSignal.timeout(7000) });
                if (res.ok) {
                    const j = await res.json();
                    posts = (j.memes || [])
                        .filter((m) => !m.nsfw && m.url)
                        .map((m) => ({
                            title: m.title || '',
                            url: m.url,
                            score: m.ups || 0,
                            author: m.author || 'reddit',
                            permalink: m.postLink || m.url
                        }));
                }
            } catch (e) { lastErr = e.message; }
        }

        try {
            if (!posts.length) throw new Error(lastErr || 'No image posts found in this subreddit.');

            os._lastMemePosts = posts;
            container.innerHTML = posts.map((post, idx) => `
                <div class="break-inside-avoid relative group border border-white/10 rounded-xl overflow-hidden bg-[#0b0e16] hover-target cursor-none shadow-md mb-3.5" onclick="os.openMemeLightbox(os._lastMemePosts[${idx}].url)">
                    <img src="${os._html(post.url)}" class="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.style.display='none'">
                    <div class="p-2.5 bg-black/50 border-t border-white/[0.06]">
                        <div class="text-gray-100 text-xs font-medium line-clamp-2 leading-snug">${os._html(post.title)}</div>
                        <div class="text-[11px] text-gray-400 flex items-center justify-between mt-1.5">
                            <span class="text-emerald-300 font-mono">▲ ${Number(post.score || 0).toLocaleString()}</span>
                            <div class="flex items-center gap-2">
                                <button type="button" onclick="event.stopPropagation(); SystemState.settings.wallpaper_custom_url = os._lastMemePosts[${idx}].url; os.setOption('wallpaper_mode','custom'); window.Notifications && Notifications.push('Wallpaper','Applied image backdrop');" class="text-sky-300 hover:underline cursor-none hover-target">Wallpaper</button>
                                <a href="${os._html(post.permalink)}" target="_blank" rel="noopener" onclick="event.stopPropagation()" class="text-gray-400 hover:text-white">Post ↗</a>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
            if (window.lucide) lucide.createIcons({ root: container });
        } catch (e) {
            container.innerHTML = `<div class="text-center text-rose-300 py-10 w-full col-span-2 text-xs">Unable to load r/${os._html(os.memeSource)}<div class="text-[11px] text-gray-500 mt-1">${os._html(e.message)}</div></div>`;
        } finally {
            if (refreshIcon) refreshIcon.classList.remove('animate-spin');
        }
    }
});

})();
