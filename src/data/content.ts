export const contentFilters = ['All','Videos','UGC','Articles','X Posts'] as const;
export type ContentCategory = typeof contentFilters[number];
export const videoGroups = ['Web3','AI'] as const;
export type VideoGroup = typeof videoGroups[number];
export interface ContentImage {src:string;alt:string;width:number;height:number}
export interface ContentItem {
  preview:{title:string;label?:string;excerpt?:string;order:number};
  id:string; category:ContentCategory; title:string; description:string; platform:string;
  url:string; thumbnail:string; images:ContentImage[]; videoUrl:string|null;
  caption:string; publishedAt:string; views:string|null; engagement:string|null;
  videoGroup?:VideoGroup;
}
// X content uses public syndication data. UGC previews use public Instagram reel metadata.
// The Polymarket perps referral image is an owner-supplied replacement for the original post image.
// No view or engagement counts are inferred. Local image files keep previews fast and reliable.
// Preview copy and ordering supplied by the owner in the reference screenshots.
export const content:ContentItem[] = [
  {
    "id": "2071121247719796770",
    "category": "Videos",
    "videoGroup": "Web3",
    "title": "Nobody cares how the internet works",
    "description": "Why crypto could become as seamless as the internet we use every day.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2071121247719796770",
    "thumbnail": "/content/2071121247719796770-1.webp",
    "images": [
      {
        "src": "/content/2071121247719796770-1.webp",
        "width": 848,
        "height": 478,
        "alt": "Video poster for Nobody cares how the internet works"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2071109158590701568/vid/avc1/848x478/3lJr1s_iAUSK36_y.mp4",
    "caption": "Nobody cares how the internet works\n\nthey just use it\n\ncrypto is heading the same way\n\nsoon we'll stop caring how money moves too",
    "publishedAt": "2026-06-28T06:39:19.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Crypto, explained simply.",
      "order": 0
    }
  },
  {
    "id": "2074717587523420449",
    "category": "Videos",
    "videoGroup": "Web3",
    "title": "Propfunded AI trading competition",
    "description": "A short-form explainer on Propfunded AI’s trading competition.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2074717587523420449",
    "thumbnail": "/content/2074717587523420449-1.webp",
    "images": [
      {
        "src": "/content/2074717587523420449-1.webp",
        "width": 1200,
        "height": 675,
        "alt": "Video poster for Propfunded AI trading competition"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2074710783645319168/vid/avc1/1280x720/-B9PVxs7vLDk9Jj7.mp4",
    "caption": "Everyone crying about $0 airdrops \n\nwhile a $10,000 pool is sitting right in front of them\n\n@propfundedai launched a trading competition\n\n> join for $10\n> trade for 3 days\n> climb the p&l leaderboard\n> top 300 users win\n\nentries close july 13, winners announced july 17",
    "publishedAt": "2026-07-08T04:49:53.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Trading opportunities.",
      "order": 1
    }
  },
  {
    "id": "2123064261341773877",
    "category": "Videos",
    "videoGroup": "Web3",
    "title": "Bitget Wallet: gas fees in stablecoins",
    "description": "A short-form walkthrough of Bitget Wallet’s stablecoin gas payments and Web3 features.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2123064261341773877",
    "thumbnail": "/content/2123064261341773877-1.jpg",
    "images": [
      {
        "src": "/content/2123064261341773877-1.jpg",
        "width": 1200,
        "height": 675,
        "alt": "Video poster for Manish’s Bitget Wallet walkthrough"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2123063923142434816/vid/avc1/1280x720/hE8dgXq4QSgxwfF8.mp4",
    "caption": "stop buying ETH just to send USDT\n\n@BitgetWallet lets you pay gas in stables\n\n+ free transactions on multiple chains\n\nand it's not just a wallet\n\n> perps trading\n> onchain stocks\n> day-1 memes on every new chain\n> swap, send, p2p\n> bitget wallet card\n\neverything inside one app",
    "publishedAt": "2026-11-18T14:42:19.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Bitget Wallet, explained.",
      "order": 2
    }
  },
  {
    "id": "2125844324026052774",
    "category": "Videos",
    "videoGroup": "Web3",
    "title": "Bitget Wallet’s tokenized stock challenge",
    "description": "An explainer on Bitget Wallet’s India-only tokenized US stock trading challenge on Arbitrum.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2125844324026052774",
    "thumbnail": "/content/2125844324026052774-1.jpg",
    "images": [
      {
        "src": "/content/2125844324026052774-1.jpg",
        "width": 675,
        "height": 1200,
        "alt": "Video poster for Manish’s Bitget Wallet tokenized stock challenge explainer"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2125843889722662912/vid/avc1/720x1280/hhuZW-tyFzg9JRWK.mp4",
    "caption": "my bank account is Indian\n\nbut my portfolio wants to be American :D\n\n@BitgetWallet is running an India only trading challenge on Arbitrum \n\n> trade $20+ worth of tokenized US stocks \n> Nov 26 to Dec 2\n> $300 pool (30 winners get $10 each)\n\nplus a bigger $100k RWA rewards campaign",
    "publishedAt": "2026-11-26T06:49:17.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Tokenized stocks on Arbitrum.",
      "order": 3
    }
  },
  {
    "id": "2126542272321990682",
    "category": "Videos",
    "videoGroup": "Web3",
    "title": "Entropy: trading everyday companies",
    "description": "An explainer on trading familiar companies around the clock with Entropy.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2126542272321990682",
    "thumbnail": "/content/2126542272321990682-1.jpg",
    "images": [
      {
        "src": "/content/2126542272321990682-1.jpg",
        "width": 675,
        "height": 1200,
        "alt": "Video poster for Manish’s Entropy trading explainer"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2126537874292330496/vid/avc1/720x1280/okw_s2BemXlikqR6.mp4",
    "caption": "my screen time is finally useful\n\n@entropyIO lets you trade the companies you already use every day\n\n> chatgpt (openai isn't even listed yet, still tradable)\n> nvidia, apple, netflix too\n> any day, any hour, even weekends\n\nwhich one would you pick?",
    "publishedAt": "2026-11-28T05:02:41.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Trading everyday companies.",
      "order": 4
    }
  },
  {
    "id": "2136402979444113475",
    "category": "Videos",
    "videoGroup": "Web3",
    "title": "Using Bitget Wallet for everything",
    "description": "A short-form video about using Bitget Wallet for everyday crypto activity.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2136402979444113475",
    "thumbnail": "/content/2136402979444113475-1.jpg",
    "images": [
      {
        "src": "/content/2136402979444113475-1.jpg",
        "width": 1200,
        "height": 675,
        "alt": "Video poster for Manish’s Bitget Wallet everyday-use video"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2136402633141489664/vid/avc1/1280x720/4MBMIqVMpi3a4wTy.mp4",
    "caption": "wait\n\ni’m using @BitgetWallet for everything \n\nare you?",
    "publishedAt": "2026-12-25T10:05:37.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Bitget Wallet for everything.",
      "order": 5
    }
  },
  {
    "id": "2136792422848049453",
    "category": "Videos",
    "videoGroup": "Web3",
    "title": "Bitget Wallet Christmas keyboard giveaway",
    "description": "A short-form video about Bitget Wallet’s India-only Christmas mechanical keyboard giveaway.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2136792422848049453",
    "thumbnail": "/content/2136792422848049453-1.jpg",
    "images": [
      {
        "src": "/content/2136792422848049453-1.jpg",
        "width": 1200,
        "height": 675,
        "alt": "Video poster for Manish’s Bitget Wallet Christmas keyboard giveaway video"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2136792251481325569/vid/avc1/1280x720/_Z3bCIgzUU7wB-42.mp4",
    "caption": "shooting my shot for a new keyboard :D\n\n@BitgetWallet is giving away 3 limited edition mechanical keyboards for Christmas (India only, ends tomorrow Dec 27)\n\n> trade $10+ in Futures on Bitget Wallet\n> share your Futures PNL card on X\n> use #BitgetWalletIndiaXmas + tag @BitgetWalletSA & 3 friends\n> fill the form\n\ni already placed my trade \n\nyour turn @RahulOnchain @0x_zax @The_CoDEFi",
    "publishedAt": "2026-12-26T11:53:07.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Christmas keyboard giveaway.",
      "order": 6
    }
  },
  {
    "id": "2130240673412690285",
    "category": "Videos",
    "videoGroup": "AI",
    "title": "The exact way to leave a 9-5",
    "description": "A short-form video on leaving a 9-to-5 job.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2130240673412690285",
    "thumbnail": "/content/2130240673412690285-1.jpg",
    "images": [
      {
        "src": "/content/2130240673412690285-1.jpg",
        "width": 1200,
        "height": 675,
        "alt": "Video poster for Manish’s video on leaving a 9-to-5"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2130240148633997312/vid/avc1/1280x720/rWnTpvkOQ4PXJreR.mp4",
    "caption": "here’s the exact way to leave your 9-5 job",
    "publishedAt": "2026-12-08T09:58:49.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Leaving the 9-to-5.",
      "order": 7
    }
  },
  {
    "id": "2130946951114113213",
    "category": "Videos",
    "videoGroup": "AI",
    "title": "How I edit videos with Grok Bot",
    "description": "A beginner’s guide to editing videos with Grok Bot.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2130946951114113213",
    "thumbnail": "/content/2130946951114113213-1.jpg",
    "images": [
      {
        "src": "/content/2130946951114113213-1.jpg",
        "width": 1200,
        "height": 675,
        "alt": "Video poster for Manish’s Grok Bot video-editing guide"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2130946400800366592/vid/avc1/1280x720/ZrdGutq6yRCrH3Ew.mp4",
    "caption": "how i edit videos with grok bot (full beginner's guide)\n\nand yes i edited this with grok bot",
    "publishedAt": "2026-12-10T08:45:18.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Editing with Grok Bot.",
      "order": 8
    }
  },
  {
    "id": "2132489100217528726",
    "category": "Videos",
    "videoGroup": "AI",
    "title": "Editing with Antigravity for free",
    "description": "A short-form video on editing with Antigravity for free.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2132489100217528726",
    "thumbnail": "/content/2132489100217528726-1.jpg",
    "images": [
      {
        "src": "/content/2132489100217528726-1.jpg",
        "width": 1200,
        "height": 675,
        "alt": "Video poster for Manish’s Antigravity editing video"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2132488944130670592/vid/avc1/1280x720/NG0XU7goU7J4cF16.mp4",
    "caption": "Editing via Antigravity for FREE",
    "publishedAt": "2026-12-14T14:53:15.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Antigravity editing, free.",
      "order": 9
    }
  },
  {
    "id": "2132807678615568466",
    "category": "Videos",
    "videoGroup": "AI",
    "title": "Google AI Plus plan for free",
    "description": "A short-form video on getting the Google AI Plus plan for free.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2132807678615568466",
    "thumbnail": "/content/2132807678615568466-1.jpg",
    "images": [
      {
        "src": "/content/2132807678615568466-1.jpg",
        "width": 1200,
        "height": 675,
        "alt": "Video poster for Manish’s Google AI Plus plan video"
      }
    ],
    "videoUrl": "https://video.twimg.com/amplify_video/2132807526026719232/vid/avc1/1280x720/fSUvLuCI8Ut4l6d9.mp4",
    "caption": "Google AI plus plan for FREE",
    "publishedAt": "2026-12-15T11:59:10.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Google AI Plus, free.",
      "order": 10
    }
  },
  {
    "id": "2059133951969759537",
    "category": "Articles",
    "title": "How I Turn $100 Into Daily Income on Polymarket",
    "description": "My experience with Polymarket LP rewards, starting with a $100 portfolio.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2059133951969759537",
    "thumbnail": "/content/2059133951969759537-1.webp",
    "images": [
      {
        "src": "/content/2059133951969759537-1.webp",
        "width": 1200,
        "height": 480,
        "alt": "Cover image for How I Turn $100 Into Daily Income on Polymarket"
      }
    ],
    "videoUrl": null,
    "caption": "2 weeks ago I had $100 on Polymarket and no idea what LP rewards were.\nI was talking with @AmanXBT and getting some tips from bro\nI didn't even know what spread meant.\n2 weeks later:\n$300 portfolio",
    "publishedAt": "2026-05-26T04:46:05.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "label": "03 / EDUCATIONAL CONTENT",
      "title": "Polymarket LP rewards",
      "excerpt": "2 weeks ago I had $100 on Polymarket and no idea what LP rewards were....",
      "order": 13
    }
  },
  {
    "id": "2108058524198863023",
    "category": "X Posts",
    "title": "A paid partnership, in motion",
    "description": "A look at the activity behind a paid partnership shared on X.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2108058524198863023",
    "thumbnail": "/content/2108058524198863023-1.webp",
    "images": [
      {
        "src": "/content/2108058524198863023-1.webp",
        "width": 407,
        "height": 132,
        "alt": "Image 1 from A paid partnership, in motion"
      }
    ],
    "videoUrl": null,
    "caption": "I posted about a project yesterday with \"paid partnership\" tag\n\nand 350+ users joined with my link\n\nis this what we call motion? 👀",
    "publishedAt": "2026-10-08T04:54:52.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "label": "01 / CAMPAIGN RESULTS",
      "title": "350+ users joined",
      "excerpt": "I posted about a project yesterday with \"paid partnership\" tag\nand 350+ users joined with my link",
      "order": 11
    }
  },
  {
    "id": "2084597716802232428",
    "category": "X Posts",
    "title": "Polymarket perps referral update",
    "description": "An update on users and trading volume coming through my Polymarket referral link.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2084597716802232428",
    "thumbnail": "/content/polymarket-perps-referrals.png",
    "images": [
      {
        "src": "/content/polymarket-perps-referrals.png",
        "width": 967,
        "height": 286,
        "alt": "Updated Polymarket perps referrals: 25/100 sign-ups and $201,941.75 in volume."
      }
    ],
    "videoUrl": null,
    "caption": "Polymarket perps referral update\n\n> 22 users joined\n> $45k volume created through my link\n\nthank you everyone who joined\n\nit's still invite only nd i have last 3 referrals left\n\nif you haven't joined yet: \n\nwill share my next trade soon 👀",
    "publishedAt": "2026-08-04T11:10:00.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "label": "02 / TRADING COMMUNITY",
      "title": "$200K+ volume",
      "excerpt": "> 25 users joined\n> $200K+ volume",
      "order": 12
    }
  },
  {
    "id": "2087400088520061328",
    "category": "X Posts",
    "title": "Paid comments on X",
    "description": "A take on paid comments, incentives and the X timeline.",
    "platform": "X",
    "url": "https://x.com/Web3Manish/status/2087400088520061328",
    "thumbnail": "/content/2087400088520061328-1.webp",
    "images": [
      {
        "src": "/content/2087400088520061328-1.webp",
        "width": 845,
        "height": 1024,
        "alt": "Image 1 from Paid comments on X"
      },
      {
        "src": "/content/2087400088520061328-2.webp",
        "width": 994,
        "height": 1200,
        "alt": "Image 2 from Paid comments on X"
      }
    ],
    "videoUrl": null,
    "caption": "Pump fun paying $0.05 per comment\n\nFomo paying $0.15 per comment\n\njust make 100 X accounts \n\ndo 100 comments on each account\n\nearn $2000 daily \n\nwhat's stopping you?",
    "publishedAt": "2026-08-12T04:45:37.000Z",
    "views": null,
    "engagement": null,
    "preview": {
      "label": "04 / CRYPTO CULTURE",
      "title": "Shitpost",
      "excerpt": "Pump fun paying $0.05 per comment\nFomo paying $0.15 per comment",
      "order": 14
    }
  },
  {
    "id": "instagram-DfzdUxuSQJ9",
    "category": "UGC",
    "title": "Copying millionaires",
    "description": "An Instagram reel about copy trading.",
    "platform": "Instagram",
    "url": "https://www.instagram.com/reel/DfzdUxuSQJ9/",
    "thumbnail": "/content/instagram-DfzdUxuSQJ9.jpg",
    "images": [
      {
        "src": "/content/instagram-DfzdUxuSQJ9.jpg",
        "width": 360,
        "height": 640,
        "alt": "Instagram reel preview for Copying millionaires"
      }
    ],
    "videoUrl": null,
    "caption": "Copy millionaires = $$$$ \n\nComment “app” to get the link.\n\n[side hustle, money, ai, finance, trading]\n\n#fomo",
    "publishedAt": "2026-11-16",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Copying millionaires",
      "order": 15
    }
  },
  {
    "id": "instagram-DfpJenJSm7j",
    "category": "UGC",
    "title": "Copy trading",
    "description": "A short-form Instagram video about copy trading.",
    "platform": "Instagram",
    "url": "https://www.instagram.com/reel/DfpJenJSm7j/",
    "thumbnail": "/content/instagram-DfpJenJSm7j.jpg",
    "images": [
      {
        "src": "/content/instagram-DfpJenJSm7j.jpg",
        "width": 360,
        "height": 640,
        "alt": "Instagram reel preview for Copy trading"
      }
    ],
    "videoUrl": null,
    "caption": "Comment TRADE and i will send you the link.\n\n[side hustle, ai, money, investing, finance]\n\n#fomo",
    "publishedAt": "2026-11-12",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Copy trading",
      "order": 16
    }
  },
  {
    "id": "instagram-Df17JrKy8ug",
    "category": "UGC",
    "title": "Trying side hustles",
    "description": "Day 7 of trying random side hustles.",
    "platform": "Instagram",
    "url": "https://www.instagram.com/reel/Df17JrKy8ug/",
    "thumbnail": "/content/instagram-Df17JrKy8ug.jpg",
    "images": [
      {
        "src": "/content/instagram-Df17JrKy8ug.jpg",
        "width": 360,
        "height": 640,
        "alt": "Instagram reel preview for Trying side hustles"
      }
    ],
    "videoUrl": null,
    "caption": "Day 7 of trying random side hustles \n\n[side hustles, money, ai, finance, trading]\n\n#fomo",
    "publishedAt": "2026-11-17",
    "views": null,
    "engagement": null,
    "preview": {
      "title": "Trying side hustles",
      "order": 17
    }
  }
];
