const { TikTokLiveConnection, WebcastPushConnection } = require('tiktok-live-connector');
exports.connect = async (name, emit) => {
 const C = TikTokLiveConnection || WebcastPushConnection;
 const c = new C(name); const user = d => d.user?.uniqueId || d.uniqueId || d.user?.nickname || d.nickname || 'Unknown';
 const meta=d=>({display:String(d.user?.nickname||d.nickname||user(d)),giftImage:d.giftPictureUrl||d.gift?.image?.urlList?.[0]||d.giftDetails?.giftImage?.urlList?.[0]||''});
 const avatar=d=>{const a=d.user?.profilePictureUrl||d.profilePictureUrl||d.user?.avatarThumb?.urlList?.[0]||d.user?.avatarThumb?.url_list?.[0];return typeof a==='string'?a:''};
 c.on('chat',d=>emit('chat',user(d),String(d.comment||''),avatar(d),'',meta(d)));
 c.on('gift', d=>{if((d.giftType ?? d.gift?.giftType)===1 && !d.repeatEnd)return; const count=Number(d.diamondCount ?? d.gift?.diamondCount ?? d.giftDetails?.diamondCount ?? 0)*Number(d.repeatCount||1);if(count>0)emit('gift',user(d),count,avatar(d),String(d.giftName||d.gift?.name||d.giftDetails?.giftName||''),meta(d))});
 c.on('like',d=>emit('like',user(d),Number(d.likeCount||1),avatar(d),'',meta(d))); c.on('follow',d=>emit('follow',user(d),1,avatar(d),'',meta(d))); c.on('share',d=>emit('share',user(d),1,avatar(d),'',meta(d))); c.on('disconnected',()=>emit('status','disconnected',0)); c.on('error',()=>emit('status','error',0));
 try {await c.connect();return c} catch(e){try{await c.disconnect()}catch{} throw e}
};
