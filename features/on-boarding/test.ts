const getSoundCloudEmbed = (url) => {
  if (!url.includes('soundcloud.com')) return url;

  // 사운드클라우드 표준 임베드 URL 형식으로 변환
  const encodedUrl = encodeURIComponent(url);
  return `https://w.soundcloud.com/player/?url=${encodedUrl}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true`;
};
