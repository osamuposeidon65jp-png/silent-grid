const dialogContent = {
  'trailer-dialog': ['予告映像', '予告映像は公開後にご覧いただけます。'],
  'network-dialog': ['都市監視網', '首都圏の全端末を接続し、行動履歴を収集する公共インフラ。', 'network'],
  'memory-dialog': ['記憶補正プロトコル', '市民の記憶ログに生じた不整合を自動的に修復する機密技術。', 'memory'],
  'grid-dialog': ['SILENT GRID', 'アクセス権限は現在凍結中。'],
  'making-dialog': ['メイキング映像', '詳細は公開後にお知らせします。', 'making'],
  'music-dialog': ['音楽', '劇伴・主題歌情報は確定後にお知らせします。'],
  'event-dialog': ['関連イベント', '舞台挨拶・特別上映の情報は確定後にお知らせします。'],
  'theater-dialog': ['劇場チケット', '上映館・上映スケジュールは確定後にお知らせします。'],
  'stream-dialog': ['配信情報', '配信開始日・配信先は確定後にお知らせします。'],
};

const dialog = document.querySelector('#info-dialog');
const dialogImage = document.querySelector('#dialog-image');

document.querySelectorAll('[data-dialog]').forEach((button) => {
  button.addEventListener('click', () => {
    const [title, copy, image] = dialogContent[button.dataset.dialog];
    document.querySelector('#dialog-title').textContent = title;
    document.querySelector('#dialog-copy').textContent = copy;
    dialogImage.hidden = !image;
    if (image) {
      dialogImage.src = `images/${image}.webp`;
      dialogImage.alt = title + 'の図版';
    } else {
      dialogImage.removeAttribute('src');
    }
    dialog.showModal();
  });
});

const pageUrl = new URL(location.href);
pageUrl.hash = '';
const shareX = document.querySelector('#share-x');
const shareStatus = document.querySelector('#share-status');

if (pageUrl.protocol === 'https:' || pageUrl.protocol === 'http:') {
  const shareUrl = new URL('https://x.com/intent/tweet');
  shareUrl.searchParams.set('text', '「消されたのは、記憶か。それとも、真実か。」 #SILENTGRID');
  shareUrl.searchParams.set('url', pageUrl.href);
  shareX.href = shareUrl.href;
} else {
  shareX.addEventListener('click', (event) => {
    event.preventDefault();
    shareStatus.textContent = '公開URLで開くと、Xでシェアできます。';
  });
}

document.querySelector('#copy-link').addEventListener('click', async () => {
  if (pageUrl.protocol === 'file:') {
    shareStatus.textContent = '公開URLで開くと、リンクをコピーできます。';
    return;
  }
  try {
    await navigator.clipboard.writeText(pageUrl.href);
    shareStatus.textContent = 'リンクをコピーしました。';
  } catch {
    shareStatus.textContent = 'アドレスバーからURLをコピーしてください。';
  }
});
