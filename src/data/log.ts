import type { AgentVerdict } from "../lib/verdict.js"

export type AgentStats = {
	updatedAt: string
	tokensScored: number
	verdictsIssued: number
	safe: number
	risky: number
	likelyRug: number
	ticks: number
}

export const stats: AgentStats = {
	"updatedAt": "2026-11-29T14:58:42.052Z",
	"tokensScored": 23747,
	"verdictsIssued": 23747,
	"safe": 20191,
	"risky": 1653,
	"likelyRug": 1903,
	"ticks": 1331
}

export const verdicts: AgentVerdict[] = [
	{
		"id": "32b063b55583",
		"ts": "2026-11-29T14:58:37.106Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 94091746.64,
		"hash": "32b063b555833be360bff192f64c6c5205513bb0229dc36ad9812f57e0b34d67"
	},
	{
		"id": "d8c9f8fabe21",
		"ts": "2026-11-29T14:58:37.764Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 28857411.83,
		"hash": "d8c9f8fabe21bf57a7d61dd1a701d13884e98d7ec1690a734cb53283fe57fd8d"
	},
	{
		"id": "f1b79cedd82e",
		"ts": "2026-11-29T14:58:38.009Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 338335.98,
		"hash": "f1b79cedd82e100e664f1b84b1d1e7574258a5df664fae016e4230cec60d2a63"
	},
	{
		"id": "9c0e8dd1144c",
		"ts": "2026-11-29T14:58:38.255Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3099114.01,
		"hash": "9c0e8dd1144cc0fa6dc91de7ea0777c02881d7a5faaac25910146e21355fc1c2"
	},
	{
		"id": "cbcfa00645cc",
		"ts": "2026-11-29T14:58:38.499Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 377839.7,
		"hash": "cbcfa00645cc577c0aa978960f2bf4b494c3a79fa7445fcd05cb59016a269bf3"
	},
	{
		"id": "b9d26c461d4f",
		"ts": "2026-11-29T14:58:38.750Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 760395.28,
		"hash": "b9d26c461d4ffd27cce849ccb0a56e8149c48518302ab6ee450c8f6755ef512b"
	},
	{
		"id": "b29067713fae",
		"ts": "2026-11-29T14:58:38.994Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced"
		],
		"liquidityUsd": 1901308.22,
		"hash": "b29067713faed58348866e6eee040bc9216a3e5bfff18e998d05efe919299d81"
	},
	{
		"id": "4006fb80124d",
		"ts": "2026-11-29T14:58:39.239Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1431929.97,
		"hash": "4006fb80124d4d265307b05aeafd489de4f57bb722754b0155f76505b862f48e"
	},
	{
		"id": "566e6f7289c6",
		"ts": "2026-11-29T14:58:39.506Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 641457.73,
		"hash": "566e6f7289c6fd1e52cd7a738410057a4fdcc35bec66d9c315d683b1eabdfdd8"
	},
	{
		"id": "8a6e52aa5e02",
		"ts": "2026-11-29T14:58:39.757Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 6980851.78,
		"hash": "8a6e52aa5e02387a7d658bee680fda43e88f80ad9c0f671faa19e92049721495"
	},
	{
		"id": "c2da06697cfb",
		"ts": "2026-11-29T14:58:39.985Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 539542.44,
		"hash": "c2da06697cfb5984c929d487ad6fc081c9d5ebafcbf9e2cf45c6972f70aeca1c"
	},
	{
		"id": "52fd08346eb8",
		"ts": "2026-11-29T14:58:40.212Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1901081.32,
		"hash": "52fd08346eb8ffd7266e9d9f07cd9eb50796bd1ea2964260a92acfc7d6d97351"
	},
	{
		"id": "0d3fbe98f3f8",
		"ts": "2026-11-29T14:58:40.440Z",
		"symbol": "VELVET",
		"token": "0xbF927b841994731C573BDF09ceB0c6B0Aa887cDd",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1289349.78,
		"hash": "0d3fbe98f3f8ed0a8e585414f83a93a4b738367b260a3b1f81e12fb8b9ad0b02"
	},
	{
		"id": "91b3e0d862bc",
		"ts": "2026-11-29T14:58:40.676Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 700065.87,
		"hash": "91b3e0d862bc6b165edf11725adf1925704863863765bf4dd31cef15bacf7cc9"
	},
	{
		"id": "d90069b9f6e5",
		"ts": "2026-11-29T14:58:40.906Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 669951.55,
		"hash": "d90069b9f6e5bbca9d7d3c8cb3ab09cc0f5ac127ba147c768af006338001e2aa"
	},
	{
		"id": "0f2948214392",
		"ts": "2026-11-29T14:58:41.133Z",
		"symbol": "Surplus",
		"token": "0xC52aeDec3374422d7510E294cfAa90799595CBa3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1100864.6,
		"hash": "0f2948214392db6bfaa1677f1f2c85bb0d59a97660093ac81b5b0955fe2cc944"
	},
	{
		"id": "95ee5738ce36",
		"ts": "2026-11-29T14:58:41.361Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4491269.76,
		"hash": "95ee5738ce36cd5ffd978016a4a4546e7ea557dfdf572ae47b1e5d68bd017043"
	},
	{
		"id": "753f90245375",
		"ts": "2026-11-29T14:58:41.596Z",
		"symbol": "TIBBIR",
		"token": "0xA4A2E2ca3fBfE21aed83471D28b6f65A233C6e00",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1767573.71,
		"hash": "753f90245375c0e0f9c709682ee32ca0a477053eb3706da60afbaed58690a9dc"
	},
	{
		"id": "195c1fda4e22",
		"ts": "2026-11-29T14:58:41.823Z",
		"symbol": "ICNT",
		"token": "0xE0Cd4cAcDdcBF4f36e845407CE53E87717b6601d",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 129510.86,
		"hash": "195c1fda4e221a50fd2684d8fd0f97ee444ea5cbb3ae9c93ee140e1a49137110"
	},
	{
		"id": "4b6116d3067d",
		"ts": "2026-11-29T14:58:42.052Z",
		"symbol": "NOCK",
		"token": "0x9B5E262cF9bb04869ab40b19AF91D2dc85761722",
		"score": 26,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.48,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced",
			"sim_honeypot"
		],
		"liquidityUsd": 776660.89,
		"hash": "4b6116d3067d856f332707d5a30f769485722dadbf5e73f0adbf9f74c348cbd9"
	},
	{
		"id": "367aa1e0de9c",
		"ts": "2026-11-29T05:24:56.008Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 94106234.58,
		"hash": "367aa1e0de9c197b24ee2ebe96172295479834cb4b03e02cb3b8e9616208b603"
	},
	{
		"id": "0f5e95766429",
		"ts": "2026-11-29T05:24:56.508Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 28099374.39,
		"hash": "0f5e957664291e2b558bbe2ccfd71f67dce9e281fbd48683ee6ef85de6c4429d"
	},
	{
		"id": "94c45013c55e",
		"ts": "2026-11-29T05:24:56.991Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 336134.56,
		"hash": "94c45013c55e2ff6fe69e189a089fe7cd8b5400a25ffdbe0dd5456b5f108700f"
	},
	{
		"id": "44d110cc3768",
		"ts": "2026-11-29T05:24:57.260Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3096412.69,
		"hash": "44d110cc37683ff7c2b435a52e4b70fada02d279446145317c2b6c855e67a175"
	},
	{
		"id": "9c9e96b16c6f",
		"ts": "2026-11-29T05:24:57.528Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 376764.94,
		"hash": "9c9e96b16c6f692ee1bf83157b4e14a6ef51708d7e30e4d55d34a6f901963c09"
	},
	{
		"id": "4ff91adf53e2",
		"ts": "2026-11-29T05:24:57.798Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 752217.92,
		"hash": "4ff91adf53e27c9317af5abd117ea00979a79da74ac831bf242762956fb1adc0"
	},
	{
		"id": "befa3140f769",
		"ts": "2026-11-29T05:24:58.062Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 3096412.69,
		"hash": "befa3140f769babcd5efb42c2876b865285f2480f541d4d68bc09b0e7c63b984"
	},
	{
		"id": "d5dd01ccc1ed",
		"ts": "2026-11-29T05:24:58.323Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1419513.93,
		"hash": "d5dd01ccc1edc9ebd937924febc3a2bde6638372239f2961b4e80dbe2a20fe67"
	},
	{
		"id": "23d3563cf5f1",
		"ts": "2026-11-29T05:24:58.582Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 656016.75,
		"hash": "23d3563cf5f18a4b91890268a84a65c3746c3b498ce49a48e01dd257b2fee721"
	},
	{
		"id": "82c2b3bc7446",
		"ts": "2026-11-29T05:24:58.848Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 7021417.87,
		"hash": "82c2b3bc74461502eaeb36077f2b2ebf9810742fc9747170fa53fff25515903e"
	},
	{
		"id": "3a81a5376f89",
		"ts": "2026-11-29T05:24:59.102Z",
		"symbol": "VELVET",
		"token": "0xbF927b841994731C573BDF09ceB0c6B0Aa887cDd",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1326239.78,
		"hash": "3a81a5376f89aebdb3a98a8af2c5cd900c22271d02425fc5be0a36569277adde"
	},
	{
		"id": "903433c5ad93",
		"ts": "2026-11-29T05:24:59.348Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2875268.92,
		"hash": "903433c5ad934d51fa669f867431ceccb2ca2f809014b21a4571647bed4fa0ef"
	},
	{
		"id": "05222d5b8c46",
		"ts": "2026-11-29T05:24:59.587Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1979067.34,
		"hash": "05222d5b8c461e3f5c7c0dc15e44dbcd0a57f2c50939f55270a2252991bbd573"
	},
	{
		"id": "09db15917c29",
		"ts": "2026-11-29T05:24:59.835Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 654961.47,
		"hash": "09db15917c291f59a94ffc1623aca4fc2f391c2d3f15bd011319a8ee9c1cd733"
	},
	{
		"id": "4b4b8487e006",
		"ts": "2026-11-29T05:25:00.086Z",
		"symbol": "NOCK",
		"token": "0x9B5E262cF9bb04869ab40b19AF91D2dc85761722",
		"score": 26,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.48,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced",
			"sim_honeypot"
		],
		"liquidityUsd": 737131.15,
		"hash": "4b4b8487e0062f5ae12590a3c17f6bc8a1ba45deba9fb285fb6270ba5d63fbff"
	},
	{
		"id": "ea756c9c01c5",
		"ts": "2026-11-29T05:25:00.353Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 532655.98,
		"hash": "ea756c9c01c5f850fe5de41b37e76142cd19b3e3e5d48c72be05fc4586b208b0"
	},
	{
		"id": "f7b7767c9a81",
		"ts": "2026-11-29T05:25:00.615Z",
		"symbol": "SPCXc",
		"token": "0xb2000000000000000000007b9fcbd005511aCBd5",
		"score": 22,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.56,
		"flags": [
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 1171479.54,
		"hash": "f7b7767c9a815b3833b161b30815c87294d6a9f56d517e287131baad8a21b9eb"
	},
	{
		"id": "356fd0625868",
		"ts": "2026-11-29T05:25:00.883Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 700177.86,
		"hash": "356fd06258681f9f2630babab492dcf8d3a51cfe355b19fe1f86b2ce2f91a3c1"
	},
	{
		"id": "a74ccbcfc165",
		"ts": "2026-11-29T05:25:01.143Z",
		"symbol": "CTR",
		"token": "0x11030f79109269d796fd0FB956D6244e502757f7",
		"score": 14,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.72,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 632934.59,
		"hash": "a74ccbcfc165aa4f65f1f58c200f8205dbe59eecce2ae512c52e87fc584d32b5"
	},
	{
		"id": "a277fa0f7de5",
		"ts": "2026-11-28T23:18:07.937Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 94043815.24,
		"hash": "a277fa0f7de5e0d66f6192017a2cd12667f16051545c3d6d38edee95a2a783b1"
	},
	{
		"id": "569bb22d8abc",
		"ts": "2026-11-28T23:18:08.647Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 28118493.77,
		"hash": "569bb22d8abcdd8014393ab5e8cba1212b92417c0bc0e14e4c6d97be7d437c4c"
	},
	{
		"id": "f8c74914f79e",
		"ts": "2026-11-28T23:18:08.913Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 331996.68,
		"hash": "f8c74914f79e6b352eeed412cc7d2898bf7abbecfe6260dfd0fc9d7c17054c17"
	},
	{
		"id": "aac69c3f7690",
		"ts": "2026-11-28T23:18:09.182Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3109238.2,
		"hash": "aac69c3f76901c8d8fb7d5523471f4e444e5bb94986bbbf4a322311008460922"
	},
	{
		"id": "133043f7ee1c",
		"ts": "2026-11-28T23:18:09.444Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 379616.93,
		"hash": "133043f7ee1ca89d4545294e852f6dcbf4fdcabb4c7795b2e0c56cd35e36058e"
	},
	{
		"id": "5a8f4c92c696",
		"ts": "2026-11-28T23:18:09.703Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 752993.53,
		"hash": "5a8f4c92c6961c13fdefb324a999eb5837dbb6a029283e2e6b3a0d198874d552"
	},
	{
		"id": "dfcc0858da4c",
		"ts": "2026-11-28T23:18:09.960Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 3109238.2,
		"hash": "dfcc0858da4cf77cfe354e76fbcdc09e98cdf86c73abda2ca4df511ee341fe8b"
	},
	{
		"id": "e84a7fc1128a",
		"ts": "2026-11-28T23:18:10.221Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1421264.56,
		"hash": "e84a7fc1128a06c5f1bd8b2bf6e4c5bda4e828a8b67e4a5355ebae694494133c"
	},
	{
		"id": "7934b0f75c84",
		"ts": "2026-11-28T23:18:10.489Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 651382.33,
		"hash": "7934b0f75c84e7b63e4d9873b5531db7dc206cc322a3d849c477621d05b2cb3d"
	},
	{
		"id": "8ec057476098",
		"ts": "2026-11-28T23:18:10.753Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 7043285.48,
		"hash": "8ec057476098c4bbe3016af52f1082224b733a8e5e60c0cd718c33cc5e4e2274"
	},
	{
		"id": "db3b1f0104b4",
		"ts": "2026-11-28T23:18:10.998Z",
		"symbol": "VELVET",
		"token": "0xbF927b841994731C573BDF09ceB0c6B0Aa887cDd",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1308052.64,
		"hash": "db3b1f0104b4f69ed50061bf63b4b0f769cc410af1d362d3254386c5264e5a3b"
	},
	{
		"id": "4edb65a8e706",
		"ts": "2026-11-28T23:18:11.241Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2860085.59,
		"hash": "4edb65a8e7067ff40b4788d366af6d638b0080cd9c6bea505252e4bc1616e3ea"
	},
	{
		"id": "5e86cf7058ae",
		"ts": "2026-11-28T23:18:11.482Z",
		"symbol": "NOCK",
		"token": "0x9B5E262cF9bb04869ab40b19AF91D2dc85761722",
		"score": 26,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.48,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced",
			"sim_honeypot"
		],
		"liquidityUsd": 734376.05,
		"hash": "5e86cf7058ae8d36c215a5055be50734591a885176897f82307e91533f1e5cce"
	},
	{
		"id": "7794ecfa8c87",
		"ts": "2026-11-28T23:18:11.726Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 2085186.17,
		"hash": "7794ecfa8c87d5da24a70b8e17f5f3fc1c87ed5a876069e3f1eada904e2c3381"
	},
	{
		"id": "0e468d4b6a3f",
		"ts": "2026-11-28T23:18:11.967Z",
		"symbol": "SPCXc",
		"token": "0xb2000000000000000000007b9fcbd005511aCBd5",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1158275.64,
		"hash": "0e468d4b6a3f1a7e6da43812b6274bb346b4379f8b1837b2d6d63574558ee657"
	},
	{
		"id": "e750f51d3ae8",
		"ts": "2026-11-28T23:18:12.222Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 530896.1,
		"hash": "e750f51d3ae83788bad3c1df1a8a539bc61dac1d6c01acd0bce874afe098d85f"
	},
	{
		"id": "c1e95de122a8",
		"ts": "2026-11-28T23:18:12.463Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 658537.05,
		"hash": "c1e95de122a8640689044f9d4155e5eb7a3c9ea56069e2ac4e038aab9f6831c8"
	},
	{
		"id": "f8384c0c0c96",
		"ts": "2026-11-28T23:18:12.705Z",
		"symbol": "CTR",
		"token": "0x11030f79109269d796fd0FB956D6244e502757f7",
		"score": 26,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.48,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced",
			"sim_honeypot"
		],
		"liquidityUsd": 631947.71,
		"hash": "f8384c0c0c96c6b1f939f2b698def4214f2a2de50838853db5e142ec93cf23c1"
	},
	{
		"id": "b779ba345785",
		"ts": "2026-11-28T23:18:12.946Z",
		"symbol": "ANTc",
		"token": "0xb20000000000000000000016e38FD364d271Ba28",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1457103.27,
		"hash": "b779ba345785daafdd7fe79a0f1e4f83961700d635f2548e07d852403ac48758"
	},
	{
		"id": "ad78871962ed",
		"ts": "2026-11-28T17:55:19.588Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 94178272.47,
		"hash": "ad78871962ed708a7bdbab829ab2447ff7ffec6956b3c0b78be0a0b549211280"
	},
	{
		"id": "ab9619143311",
		"ts": "2026-11-28T17:55:20.092Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 27851929.2,
		"hash": "ab961914331152bf38d75732b1d16566b99bc542e80533800132a01bf085e0d5"
	},
	{
		"id": "2c37e63e1f5b",
		"ts": "2026-11-28T17:55:20.352Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 332482.36,
		"hash": "2c37e63e1f5bf04458155e7c1d846752f73c0abcdcd818e5c4189bc5a2d5c40a"
	},
	{
		"id": "a64d69a057ab",
		"ts": "2026-11-28T17:55:20.615Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3111838.75,
		"hash": "a64d69a057abb55ef40b6df5ab5bb8b553611f96f5b194ea4b4090fdc1425a9c"
	},
	{
		"id": "c2c54cf73c3d",
		"ts": "2026-11-28T17:55:20.877Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 375425.98,
		"hash": "c2c54cf73c3da238699412072a8fd66c2f1e3a4fb030cf8a08fa1fc243e434ab"
	},
	{
		"id": "1029e9e75e5c",
		"ts": "2026-11-28T17:55:21.162Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 758997.46,
		"hash": "1029e9e75e5cdf1f18ac53f73acb1da97a6e46f38b52914c55a6216748f77234"
	},
	{
		"id": "80d730f8e36b",
		"ts": "2026-11-28T17:55:21.446Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 3111838.75,
		"hash": "80d730f8e36b53a983cc86c00b59eac98362e0ab7292a4cb78470c9ca090d408"
	},
	{
		"id": "3b1ded1e40d4",
		"ts": "2026-11-28T17:55:21.726Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1419079.09,
		"hash": "3b1ded1e40d4efa7c5743ced5d9e55943fff0d576e264ac9664f1fed6ac0076e"
	},
	{
		"id": "36a32924ebc7",
		"ts": "2026-11-28T17:55:22.007Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 640103.93,
		"hash": "36a32924ebc748ab7c975586a53375720747b624561e4815ed1162a2a250ee43"
	},
	{
		"id": "a46b8afcf306",
		"ts": "2026-11-28T17:55:22.277Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 7075097.08,
		"hash": "a46b8afcf3068f9c03dc4ca338911c4b05d0b9a6c3781bc4f7a4893b304d2324"
	},
	{
		"id": "222a004f9057",
		"ts": "2026-11-28T17:55:22.524Z",
		"symbol": "VELVET",
		"token": "0xbF927b841994731C573BDF09ceB0c6B0Aa887cDd",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1279657.44,
		"hash": "222a004f905748a71e06145f01fb2145a1128e9c2a68995fd3f17b1e69490177"
	},
	{
		"id": "fc90b6481556",
		"ts": "2026-11-28T17:55:22.772Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2861986.82,
		"hash": "fc90b6481556570c39ef5846a7382b33065501776d75606ddd5c6febcfc8621a"
	},
	{
		"id": "33d754aeb097",
		"ts": "2026-11-28T17:55:23.016Z",
		"symbol": "NOCK",
		"token": "0x9B5E262cF9bb04869ab40b19AF91D2dc85761722",
		"score": 26,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.48,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced",
			"sim_honeypot"
		],
		"liquidityUsd": 753815.04,
		"hash": "33d754aeb097e6bafeb8dbcf9f503aaf0c0561bc0f4e29888029ae788e612d77"
	},
	{
		"id": "f749122fc5b1",
		"ts": "2026-11-28T17:55:23.263Z",
		"symbol": "PORTAL",
		"token": "0x0FfebC403F2d3dd9EA5501ca03916E98967aCB2D",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 70890.86,
		"hash": "f749122fc5b12fbe5ee2cf6a4644ff4a8436b4ff363ecaecb9530a8a8280e4fc"
	},
	{
		"id": "ffbf2c4e533c",
		"ts": "2026-11-28T17:55:23.514Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2452557.48,
		"hash": "ffbf2c4e533c6513052c90036f64a1952cf840bd6d5840817085a13d185bdf57"
	},
	{
		"id": "a8174732c591",
		"ts": "2026-11-28T17:55:23.756Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 524261.94,
		"hash": "a8174732c591c450861db560f98e5fcc32eff6e376c704dc300bec1102bb4047"
	},
	{
		"id": "9014a0ad2793",
		"ts": "2026-11-28T17:55:24.021Z",
		"symbol": "SPCXc",
		"token": "0xb2000000000000000000007b9fcbd005511aCBd5",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1154229.36,
		"hash": "9014a0ad27934785a9a4df81201eedf7309436da6071197e0b91381f667a4154"
	},
	{
		"id": "bb2bbdadbe3c",
		"ts": "2026-11-28T17:55:24.266Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 2145006.91,
		"hash": "bb2bbdadbe3ce2b49bc7675550052a6137db5f320b5777d6b8592f1535a1bcc5"
	},
	{
		"id": "0d4276505ba0",
		"ts": "2026-11-28T17:55:24.515Z",
		"symbol": "CTR",
		"token": "0x11030f79109269d796fd0FB956D6244e502757f7",
		"score": 26,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.48,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced",
			"sim_honeypot"
		],
		"liquidityUsd": 644133.62,
		"hash": "0d4276505ba09ff892d0750093db20ade4a60cca9e0f9beb47387ce94f052caf"
	},
	{
		"id": "3ea69f354d77",
		"ts": "2026-11-28T09:44:27.855Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 94537591.46,
		"hash": "3ea69f354d77a776220a393ea1af5e03d335a5b66b04f1bf7ae30af0cab6d475"
	},
	{
		"id": "276010daea53",
		"ts": "2026-11-28T09:44:28.137Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 27881633.7,
		"hash": "276010daea5377099b283df42de7e3168a18846b9eb6bf7dff768b27f9a5aa70"
	},
	{
		"id": "a0dd3cba8eea",
		"ts": "2026-11-28T09:44:28.412Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 334565.47,
		"hash": "a0dd3cba8eeaf4c64998da03e88058a05e5de9547e3b0bf2b9ddfeb670afbffa"
	},
	{
		"id": "92b0afca7456",
		"ts": "2026-11-28T09:44:28.686Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3119334.96,
		"hash": "92b0afca7456b98b45648097250af47046d6df0fd816e117eefa8dc4f97ea4d8"
	},
	{
		"id": "bfb7b6709e25",
		"ts": "2026-11-28T09:44:28.945Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 383604.1,
		"hash": "bfb7b6709e25a87e6d7e4e89eb4d470abc4a414bb8601e614b2b5899a9881661"
	},
	{
		"id": "e3cca1593b83",
		"ts": "2026-11-28T09:44:29.200Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 762098.01,
		"hash": "e3cca1593b8390b2c6fc51fe51e41ab5b87e05a2a7529f083dee169d83adbee5"
	},
	{
		"id": "92c3f8b8d7cb",
		"ts": "2026-11-28T09:44:29.469Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 3119334.96,
		"hash": "92c3f8b8d7cb801212075f6c9e3c14acbf20d1a9a25580da967f189eb24008da"
	},
	{
		"id": "4d91749bc6ea",
		"ts": "2026-11-28T09:44:29.751Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1376348.31,
		"hash": "4d91749bc6ea77c1723f1d86195bb15be41e0016a751c60c3abf60439381f922"
	},
	{
		"id": "e8993dae1892",
		"ts": "2026-11-28T09:44:30.023Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 603164.06,
		"hash": "e8993dae1892f75ff1f3f8012116768572ea4b08d54155bfaec3abdeb28371b2"
	},
	{
		"id": "67dbf10a81b7",
		"ts": "2026-11-28T09:44:30.280Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 2453161.97,
		"hash": "67dbf10a81b71f95a343190d6a07e9292e6bd3b35e030a33bfa897532ab6e98f"
	},
	{
		"id": "850e5cbc7835",
		"ts": "2026-11-28T09:44:30.522Z",
		"symbol": "PORTAL",
		"token": "0x0FfebC403F2d3dd9EA5501ca03916E98967aCB2D",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 69730.33,
		"hash": "850e5cbc7835e4ca87363a245755eda56c588ae9b3c6b0005f3dad9e3a6d586e"
	},
	{
		"id": "91f39a4c4120",
		"ts": "2026-11-28T09:44:30.775Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 7107011.94,
		"hash": "91f39a4c412090173073e2fe5bdbe3f56d568f6ef0298fe46cab5c1ca09a0bf5"
	},
	{
		"id": "505bc054c18f",
		"ts": "2026-11-28T09:44:31.030Z",
		"symbol": "REPPO",
		"token": "0xFf8104251E7761163faC3211eF5583FB3F8583d6",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 312536.79,
		"hash": "505bc054c18ff9b31d4739685cee262be6246f81934d60114b45467230f11e2d"
	},
	{
		"id": "a98ca29fd3a9",
		"ts": "2026-11-28T09:44:31.269Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1965916.97,
		"hash": "a98ca29fd3a9ca06c6f0ffab0fcadc53f6b6e8277bf0b7d7a4ccc72e19a2c63a"
	},
	{
		"id": "c97d270ba4d0",
		"ts": "2026-11-28T09:44:31.509Z",
		"symbol": "VELVET",
		"token": "0xbF927b841994731C573BDF09ceB0c6B0Aa887cDd",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1353238.33,
		"hash": "c97d270ba4d0527b8cc69a13d0e1eb0eebaa05f7fc35d708d8c59c6731a51faa"
	},
	{
		"id": "4bdc3c8d1dcb",
		"ts": "2026-11-28T09:44:31.763Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 700379.49,
		"hash": "4bdc3c8d1dcb398e0e90f324473498fbc1c8dffa61420daec366be5d6e99442d"
	},
	{
		"id": "b0d222f6fe1f",
		"ts": "2026-11-28T09:44:32.002Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 515518.8,
		"hash": "b0d222f6fe1f427e8a2fd4bcaa9d2561915eb5839c568705f2e8a9e9838b2427"
	},
	{
		"id": "627386388da1",
		"ts": "2026-11-28T09:44:32.243Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 931248.63,
		"hash": "627386388da1c820a27bdddf6f9d99b22257fe9190d29a7f3d9504e10996b108"
	},
	{
		"id": "c39e89f4819d",
		"ts": "2026-11-28T09:44:32.495Z",
		"symbol": "TIBBIR",
		"token": "0xA4A2E2ca3fBfE21aed83471D28b6f65A233C6e00",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1770497.84,
		"hash": "c39e89f4819dcd3e6052f02579ac8b5f8ec52ecbe2f7407ebc3c2f4e5d7eca3d"
	},
	{
		"id": "a72963cc2688",
		"ts": "2026-11-28T01:01:12.499Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 94901175.06,
		"hash": "a72963cc2688a3134d983839242056e86914c9d5aeb9bb83869a2d5e1b7ea642"
	},
	{
		"id": "404e27ded95b",
		"ts": "2026-11-28T01:01:12.763Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 28039595.37,
		"hash": "404e27ded95b3f73bd5546d80045db0dfe835059e432e07ef484e0a8e5485edd"
	},
	{
		"id": "e4ce72f67cb4",
		"ts": "2026-11-28T01:01:12.976Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 336491.48,
		"hash": "e4ce72f67cb417fc127012652b54836b2cc32135dab968bbfa31923cc8a2a8db"
	},
	{
		"id": "e0eeee9f08ce",
		"ts": "2026-11-28T01:01:13.180Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3159143.74,
		"hash": "e0eeee9f08ceeedbf7c0da8e85da2b5cd54f3af8c024688d297c2157272c5916"
	},
	{
		"id": "e3d2102f503d",
		"ts": "2026-11-28T01:01:13.452Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 393087.44,
		"hash": "e3d2102f503d1eb4e93980cb92983229df48922a50e5d4f5f1d358ee2aad8a07"
	},
	{
		"id": "bb819eb240d1",
		"ts": "2026-11-28T01:01:13.663Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 770269.28,
		"hash": "bb819eb240d1ee056091ac3fd3e270260516170aa680b7feb69c8a9af457d4a6"
	},
	{
		"id": "badb045e6dd5",
		"ts": "2026-11-28T01:01:13.882Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced"
		],
		"liquidityUsd": 1951681.78,
		"hash": "badb045e6dd50d754ba57e9aeebdb222af53816cd659fe6970347ab73006c3da"
	},
	{
		"id": "1f39f1673db9",
		"ts": "2026-11-28T01:01:14.127Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1265176.56,
		"hash": "1f39f1673db9cf1a119ffca5dc21d3e84f33bdea0c7ee0a6627a5defce283e3d"
	},
	{
		"id": "2c54d99acc8a",
		"ts": "2026-11-28T01:01:14.387Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 590191.4,
		"hash": "2c54d99acc8a66b5017b7e1b9eff0592bbb70a09196465f48407a145fb69dd5d"
	},
	{
		"id": "6322495c26eb",
		"ts": "2026-11-28T01:01:14.679Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 12,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.76,
		"flags": [
			"volume_liquidity_anomaly",
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 1950880.61,
		"hash": "6322495c26eb02004b4c50fb2a60b4515545c26eeffcf52b27422ae3619112fb"
	},
	{
		"id": "aa09855732b5",
		"ts": "2026-11-28T01:01:14.884Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2500384.81,
		"hash": "aa09855732b551a498eb965c51d6a70c95a9467112a9289e1aa88ce7fcb2794e"
	},
	{
		"id": "5a67e46e68d5",
		"ts": "2026-11-28T01:01:15.120Z",
		"symbol": "REPPO",
		"token": "0xFf8104251E7761163faC3211eF5583FB3F8583d6",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 322679.62,
		"hash": "5a67e46e68d5c9e492f623a5d0b2807101e644704ceaafb3ca81aac276406e73"
	},
	{
		"id": "4151913a046d",
		"ts": "2026-11-28T01:01:15.339Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 814719.97,
		"hash": "4151913a046de0e151baa7a424aa382a3a3fc58cfe7e2523c3f959e840a0f2cb"
	},
	{
		"id": "506b0c2c62e4",
		"ts": "2026-11-28T01:01:15.542Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 7020560.1,
		"hash": "506b0c2c62e47ee721791f8feea20e55d0d1cc3bc9b74791c9a0b39c56e4a8c4"
	},
	{
		"id": "6200ec2d987f",
		"ts": "2026-11-28T01:01:15.750Z",
		"symbol": "PORTAL",
		"token": "0x0FfebC403F2d3dd9EA5501ca03916E98967aCB2D",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 104109.97,
		"hash": "6200ec2d987f0eadeeed03f84709e2d1c65badf788ce728f2fc7209857d5b09d"
	},
	{
		"id": "fb3921ee4a5c",
		"ts": "2026-11-28T01:01:15.946Z",
		"symbol": "Surplus",
		"token": "0xC52aeDec3374422d7510E294cfAa90799595CBa3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1108695.19,
		"hash": "fb3921ee4a5cfaf8d3d6b2faee4a928bce5edcd2b65ef4e5df14e01ad19345cb"
	},
	{
		"id": "a03f6f421c51",
		"ts": "2026-11-28T01:01:16.221Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 944156.64,
		"hash": "a03f6f421c51e6e32379f21a8c18bf15c4e748033a462506e513d2388ca8a2df"
	},
	{
		"id": "c76a194da94e",
		"ts": "2026-11-28T01:01:16.442Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 513476.21,
		"hash": "c76a194da94e27728722065ade8de14e7315cd08739f70ccdc4ff04dcfc1b043"
	},
	{
		"id": "8c986291864f",
		"ts": "2026-11-28T01:01:16.638Z",
		"symbol": "TIBBIR",
		"token": "0xA4A2E2ca3fBfE21aed83471D28b6f65A233C6e00",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1810472.47,
		"hash": "8c986291864f49ed83e804a12dd7f5c4ffc500deeca679d1c2de7f9807ecb348"
	},
	{
		"id": "00aee3ed4ed3",
		"ts": "2026-11-27T17:11:07.610Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 94585881.89,
		"hash": "00aee3ed4ed3f66c071b437b379dfb93cf11c58af38ee60b6457a87f833619c7"
	},
	{
		"id": "71cdcf8db047",
		"ts": "2026-11-27T17:11:07.820Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 22724090.05,
		"hash": "71cdcf8db04752335b2aed0dcf8a62c9e6d1faf9b8b87df52f569f2956b1ba9c"
	},
	{
		"id": "4eaa23ca7c41",
		"ts": "2026-11-27T17:11:08.022Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 338788,
		"hash": "4eaa23ca7c4168c6e3f777630a2cbc920ad5f8a8668ca9258c830138acd78fb7"
	},
	{
		"id": "6a8164c6e0ea",
		"ts": "2026-11-27T17:11:08.214Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3213294.69,
		"hash": "6a8164c6e0ea56fccfef599f451cb3400ab38982c6a6b326c622b2d7921d4263"
	},
	{
		"id": "daec49165d1e",
		"ts": "2026-11-27T17:11:08.408Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 396021.03,
		"hash": "daec49165d1ef67834e53377603fcf521df6b645350118642211b8c0849aa31f"
	},
	{
		"id": "5bf9b12de045",
		"ts": "2026-11-27T17:11:08.653Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 766600.13,
		"hash": "5bf9b12de045581e3ce2ca94e14c69337836ffad1dbe2bc8b817a66f8f62aca7"
	},
	{
		"id": "e470cba7e73a",
		"ts": "2026-11-27T17:11:08.868Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced"
		],
		"liquidityUsd": 1860883.97,
		"hash": "e470cba7e73a3feecf2486f5ade6a7504b4009628ab3fdc8f32aff7aa0912b15"
	},
	{
		"id": "3f062af04e89",
		"ts": "2026-11-27T17:11:09.086Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1427454.57,
		"hash": "3f062af04e89640456ff11458a66df4f084b353db1cd6683f94d15fa29a0f0f9"
	},
	{
		"id": "0da0ec6050c9",
		"ts": "2026-11-27T17:11:09.296Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 578351.85,
		"hash": "0da0ec6050c944184f2908a298cb4ae1353b03e9bf93bed0cd3607477591aada"
	},
	{
		"id": "9577850ed36d",
		"ts": "2026-11-27T17:11:09.481Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 12,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.76,
		"flags": [
			"volume_liquidity_anomaly",
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 1860878.82,
		"hash": "9577850ed36d7d717f3ef36c9d421637a47f382b4b1dbd5680cbe46fabf04613"
	},
	{
		"id": "5af05c4bfe7a",
		"ts": "2026-11-27T17:11:09.682Z",
		"symbol": "REPPO",
		"token": "0xFf8104251E7761163faC3211eF5583FB3F8583d6",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 317141.42,
		"hash": "5af05c4bfe7ae15b7a5fbda09a2bd23714d9e711bf6de0c70f5a43c2818a5e8c"
	},
	{
		"id": "8cf8b161e771",
		"ts": "2026-11-27T17:11:09.867Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 7186801.21,
		"hash": "8cf8b161e771d807b98538d1321ed6775ea250a727fc0c2927ef9a577a598dfb"
	},
	{
		"id": "5145e81d4bc6",
		"ts": "2026-11-27T17:11:10.094Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 824386.91,
		"hash": "5145e81d4bc6eea22e8207d3b90ed31b283adebfea4779745bce81438df9d6cd"
	},
	{
		"id": "272fe915ec1f",
		"ts": "2026-11-27T17:11:10.309Z",
		"symbol": "Surplus",
		"token": "0xC52aeDec3374422d7510E294cfAa90799595CBa3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1146851.86,
		"hash": "272fe915ec1fcd51f1f58b2e3776a1fe15ab5998daa92c50fbe5d4616cea1984"
	},
	{
		"id": "66cf9223ebea",
		"ts": "2026-11-27T17:11:10.549Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3701378.92,
		"hash": "66cf9223ebea57712faf6493694daa5ded129f8fa9047fadebe0d10c64400354"
	},
	{
		"id": "0cd083dba431",
		"ts": "2026-11-27T17:11:10.745Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 703919.5,
		"hash": "0cd083dba431e9db8ac099e9e3e2d04eefb972f1858c4f3ebc90fea3b02b43de"
	},
	{
		"id": "3570316097c0",
		"ts": "2026-11-27T17:11:10.943Z",
		"symbol": "TIBBIR",
		"token": "0xA4A2E2ca3fBfE21aed83471D28b6f65A233C6e00",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1827023.2,
		"hash": "3570316097c03afff904dd6abf3d7cb421a6efb7f16d01330deb9d82511e2a23"
	},
	{
		"id": "ffbe538d66a3",
		"ts": "2026-11-27T17:11:11.145Z",
		"symbol": "SNDKc",
		"token": "0xb200000000000000000000397293Cb8cda9a10c5",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1362518.13,
		"hash": "ffbe538d66a36b2c8bd32cb86b619264c99e5838a215a1c4daf3ec366bb322f7"
	},
	{
		"id": "1fcf8fb1c5d4",
		"ts": "2026-11-27T17:11:11.386Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2507886,
		"hash": "1fcf8fb1c5d43d10f527f52e9cfe8de472d61de958d8baf40c946ef4994b6847"
	},
	{
		"id": "f6f49a51ecdb",
		"ts": "2026-11-27T17:11:11.599Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 677888.95,
		"hash": "f6f49a51ecdb0f0646205a4edd6bdd9a9e74e160042748350dd4fd4025f41233"
	},
	{
		"id": "598c6a2954a6",
		"ts": "2026-11-27T06:30:53.987Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 96875884.51,
		"hash": "598c6a2954a652aecdd14191eb65f33dfcd5a1faa9f547461ff6a8030fc1c2cc"
	},
	{
		"id": "ff2378be767f",
		"ts": "2026-11-27T06:30:54.501Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 23482918.84,
		"hash": "ff2378be767fb39a7551aa26f7421877733608853a536a05b257d376e15ead5a"
	},
	{
		"id": "0d3b9cdcd5ce",
		"ts": "2026-11-27T06:30:54.769Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 350460.09,
		"hash": "0d3b9cdcd5cec5e6294f6ba116bacf92577f2aec653234ef1e571351d87f41c5"
	},
	{
		"id": "2207750d3ca0",
		"ts": "2026-11-27T06:30:55.044Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3292883.93,
		"hash": "2207750d3ca048496d517173dca53a8abb8f4a264a05065fd8817b02d8950748"
	},
	{
		"id": "c1860a936923",
		"ts": "2026-11-27T06:30:55.309Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 404256.84,
		"hash": "c1860a936923c4abaef4b476c265c598f67f2b76258104386c2c1f2afa65db61"
	},
	{
		"id": "fa02d2f05578",
		"ts": "2026-11-27T06:30:55.571Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 802012.8,
		"hash": "fa02d2f055787b3bc10d3b63dc73bbb4e3f296b1105973823b060f6ce381b2d9"
	},
	{
		"id": "8fcd63625cb4",
		"ts": "2026-11-27T06:30:55.836Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced"
		],
		"liquidityUsd": 1879159.94,
		"hash": "8fcd63625cb4213464eb9ba2d01c9cb7a6619895cb650c5b5ed7f082a29a107c"
	},
	{
		"id": "cf6eae9ea061",
		"ts": "2026-11-27T06:30:56.102Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1428112.51,
		"hash": "cf6eae9ea0614eac960b4d49efe76e9ade9d991fcc4fdc26882a9def815c959b"
	},
	{
		"id": "6a664d318a8f",
		"ts": "2026-11-27T06:30:56.365Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 619541.5,
		"hash": "6a664d318a8f927cb8def28486e7c815793e130b1aaa3dd54b72a2ae7b19f1e2"
	},
	{
		"id": "e3ef095ecfd0",
		"ts": "2026-11-27T06:30:56.638Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 7345386.38,
		"hash": "e3ef095ecfd0fd2b6e71a5835496a13d0f8f6190c388c15ae12af3c029b9690c"
	},
	{
		"id": "20480ea1efbe",
		"ts": "2026-11-27T06:30:56.886Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1879162.07,
		"hash": "20480ea1efbe320cc8982ab37f3b207f0d1b9ad9d4fcd8d928ff6edd4e73153c"
	},
	{
		"id": "7892bace3d61",
		"ts": "2026-11-27T06:30:57.129Z",
		"symbol": "Surplus",
		"token": "0xC52aeDec3374422d7510E294cfAa90799595CBa3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1273531.12,
		"hash": "7892bace3d61ecd91e915eaf4571118fc9d2c45a1e06833e714128c388da0299"
	},
	{
		"id": "fee7d44abddf",
		"ts": "2026-11-27T06:30:57.383Z",
		"symbol": "REPPO",
		"token": "0xFf8104251E7761163faC3211eF5583FB3F8583d6",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 326126.01,
		"hash": "fee7d44abddf0f2ce6a4c0ddee71c1118f0f58226ed9eb852f4d624734c83999"
	},
	{
		"id": "76fc3d4d5564",
		"ts": "2026-11-27T06:30:57.628Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 729488.08,
		"hash": "76fc3d4d55640df79dc7f7a9c325e565ebc0a57768ba7ffefcc2e2b1936ae09d"
	},
	{
		"id": "24face8641f4",
		"ts": "2026-11-27T06:30:57.870Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 870973.25,
		"hash": "24face8641f4064d0935f31605f3cd10612e7fe07b3d318f8e14b0cf942876ab"
	},
	{
		"id": "d1e0aa2be371",
		"ts": "2026-11-27T06:30:58.119Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 5191046.47,
		"hash": "d1e0aa2be371542f7034d76210274e6751a7328976218ffdcbb1110cb2fd851c"
	},
	{
		"id": "28875d1d8112",
		"ts": "2026-11-27T06:30:58.364Z",
		"symbol": "FLOWER",
		"token": "0x3E12b9d6A4D12cd9b4a6d613872d0Eb32f68b380",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 202679.23,
		"hash": "28875d1d8112e8c8eb7a85bd9d801fcbf9df9337c1672fe7258a8e3ca7a16684"
	},
	{
		"id": "091b09b01b50",
		"ts": "2026-11-27T06:30:58.610Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 672843.27,
		"hash": "091b09b01b509b445256ba556a79f5ad012ee0c7591b2f609de5b9f9fe484f42"
	},
	{
		"id": "893aad29bcc9",
		"ts": "2026-11-27T06:30:58.863Z",
		"symbol": "aeon",
		"token": "0xBf8E8f0e8866a7052F948C16508644347c57aba3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 427038.76,
		"hash": "893aad29bcc99b5c9e93072b4a4a48273af25eae985a3ea3a9089d97e94697fa"
	},
	{
		"id": "53b4b8627204",
		"ts": "2026-11-26T23:27:45.448Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 94948224.72,
		"hash": "53b4b8627204beaeccb11c645c46b80c51f54a43e54a04f48b20ffbd145a42e7"
	},
	{
		"id": "f88b61577437",
		"ts": "2026-11-26T23:27:45.728Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 23240650.69,
		"hash": "f88b61577437d9cbbfa1ef153ac4bbc144fe42562475893bf716f849536a6a61"
	},
	{
		"id": "b4379c6f4a5d",
		"ts": "2026-11-26T23:27:46.005Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 350722.71,
		"hash": "b4379c6f4a5de220246938b9ab4d6f067efe8f2f579a9870a39ab9968fd17896"
	},
	{
		"id": "586cf3fbca44",
		"ts": "2026-11-26T23:27:46.272Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3244166.2,
		"hash": "586cf3fbca442d2f6f4c3a1cd316505d803c396c6fa7b5574af6b39dc2397f49"
	},
	{
		"id": "a09fce07164d",
		"ts": "2026-11-26T23:27:46.527Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 388002.13,
		"hash": "a09fce07164d0d3f3d21a29f6e5d65a0e5912943c59b928f476059dea657b066"
	},
	{
		"id": "59c93f9c7bf4",
		"ts": "2026-11-26T23:27:46.814Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 787065.91,
		"hash": "59c93f9c7bf4a171df1bb1d630a84ac407badae9b95b09067019ad74a111bc66"
	},
	{
		"id": "77e115178a2e",
		"ts": "2026-11-26T23:27:47.097Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 3244166.2,
		"hash": "77e115178a2e6f0cef7acc6dcc8a23ae3f5c1c90aace9f2ccaa04bd177b960fa"
	},
	{
		"id": "8c5b6bc70bf1",
		"ts": "2026-11-26T23:27:47.515Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1390776.52,
		"hash": "8c5b6bc70bf12c18e0fc3c1c285cb1b43baa3d562d6f4b8de4c4ff2c89f2e197"
	},
	{
		"id": "ac31e6ae2b52",
		"ts": "2026-11-26T23:27:47.784Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 616830.45,
		"hash": "ac31e6ae2b520c66da49de3f6b20c76d71d5460f981ab938d30a626f312187a0"
	},
	{
		"id": "ad08261d30e1",
		"ts": "2026-11-26T23:27:48.044Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 7147498.99,
		"hash": "ad08261d30e11de0650cfba1b8cfa29ee0f7ce87283f21fa67b8d7b1de7c554d"
	},
	{
		"id": "089720d964c6",
		"ts": "2026-11-26T23:27:48.294Z",
		"symbol": "Surplus",
		"token": "0xC52aeDec3374422d7510E294cfAa90799595CBa3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1256477.5,
		"hash": "089720d964c685bfc2413a7c3bdae4c6820532c6df00c7064e0f1a7531e3b4d1"
	},
	{
		"id": "49a24a0882bc",
		"ts": "2026-11-26T23:27:48.550Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 2118583.21,
		"hash": "49a24a0882bccda2e05f7e8988006bfe86381be97773f03c9cd9699ada3f3f4b"
	},
	{
		"id": "2643f2bcd9c4",
		"ts": "2026-11-26T23:27:48.810Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 675863.51,
		"hash": "2643f2bcd9c42845f07574e426f6409cc25aef2f8e362a90ae51811c2980c709"
	},
	{
		"id": "e548384ad14e",
		"ts": "2026-11-26T23:27:49.062Z",
		"symbol": "REPPO",
		"token": "0xFf8104251E7761163faC3211eF5583FB3F8583d6",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 350358.94,
		"hash": "e548384ad14eaab3a93097bafbd1ba04a4f1cfc85dc9d21dd00276f1a6c70ad1"
	},
	{
		"id": "4bcf3df985b8",
		"ts": "2026-11-26T23:27:49.310Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 864783.16,
		"hash": "4bcf3df985b80b55d4b340ef10cf55bbb825ed46de03d75608574e4a0964ea58"
	},
	{
		"id": "d105543a9b71",
		"ts": "2026-11-26T23:27:49.558Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 5058690.07,
		"hash": "d105543a9b715b1acd10ecb2b3b698fdf578324b2f33985fb04b933ea74f8980"
	},
	{
		"id": "ab92e3440682",
		"ts": "2026-11-26T23:27:49.821Z",
		"symbol": "FLOWER",
		"token": "0x3E12b9d6A4D12cd9b4a6d613872d0Eb32f68b380",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 208648.07,
		"hash": "ab92e3440682cf3490c933c52279cb0f35213a86f76bae2a18275b98d620f9fa"
	},
	{
		"id": "4421f5e8b466",
		"ts": "2026-11-26T23:27:50.081Z",
		"symbol": "SNDKc",
		"token": "0xb200000000000000000000397293Cb8cda9a10c5",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1272504.88,
		"hash": "4421f5e8b466709586a17e4362bf9942a35dbdc5ff35e00aefacf3a4e8ebea90"
	},
	{
		"id": "a63295bcd11a",
		"ts": "2026-11-26T23:27:50.333Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 673716.67,
		"hash": "a63295bcd11a604cabbaa8f4fd5c1701162c167a955af953075d01b32de29dab"
	},
	{
		"id": "1a5354e3492c",
		"ts": "2026-11-26T14:41:21.016Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 95243151.16,
		"hash": "1a5354e3492c3706ddca3909ed936d2451dc9e4ec93f5143e6f71d71764dd1ab"
	},
	{
		"id": "7b235904ab62",
		"ts": "2026-11-26T14:41:21.453Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 23195654.19,
		"hash": "7b235904ab6279ce010c22e7cfb6ca0b5dd6f3f3f809187e832a5b932723ff95"
	},
	{
		"id": "94c7388fbd00",
		"ts": "2026-11-26T14:41:21.722Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 339793.85,
		"hash": "94c7388fbd009e856f16ffff7dfe236170ca8951454d26ad84009de57e2938c7"
	},
	{
		"id": "a09c2d5cbbb0",
		"ts": "2026-11-26T14:41:21.993Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3247931.49,
		"hash": "a09c2d5cbbb07c349e1a7f8f4e8b72aa6bbf549227368571d9968446132e70d0"
	},
	{
		"id": "9c7ad3637f44",
		"ts": "2026-11-26T14:41:22.257Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 385857.45,
		"hash": "9c7ad3637f44836128ff1bc1a292dfbee023517c170a710343c4a702d22d89d8"
	},
	{
		"id": "2de56f340cf8",
		"ts": "2026-11-26T14:41:22.519Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 787455.34,
		"hash": "2de56f340cf8dcc70b30cd16ae6b5383fef5375477ea77b834223679742aa310"
	},
	{
		"id": "f325e0e90c4c",
		"ts": "2026-11-26T14:41:22.783Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced"
		],
		"liquidityUsd": 2159924.8,
		"hash": "f325e0e90c4c7f0ee9b8647cf4f5e79db11247159ec701693dce0463a9c236fe"
	},
	{
		"id": "484ab7e8ad64",
		"ts": "2026-11-26T14:41:23.045Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1400351.95,
		"hash": "484ab7e8ad64aaa8bae19752a4857155c42ff2d4376d0a48cfe91eea92ff5259"
	},
	{
		"id": "fe3827cbd275",
		"ts": "2026-11-26T14:41:23.307Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 606118.04,
		"hash": "fe3827cbd275a6a3c1bda5d529a4468bb7c7818a2443e17acecd97957070a9fb"
	},
	{
		"id": "cbcba2aa33b6",
		"ts": "2026-11-26T14:41:23.574Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 7294015.71,
		"hash": "cbcba2aa33b667a37ae49524698196f2a83b81a07a6f36bf8e8fb9cc1fd3bbc1"
	},
	{
		"id": "9dca29c44c3c",
		"ts": "2026-11-26T14:41:24.203Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 2159924.8,
		"hash": "9dca29c44c3c69d3b2d4f80c5af75703957c32f8ab2411fef7f1fb65b38b954c"
	},
	{
		"id": "0825b85a1d0c",
		"ts": "2026-11-26T14:41:24.454Z",
		"symbol": "Surplus",
		"token": "0xC52aeDec3374422d7510E294cfAa90799595CBa3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 1268722.12,
		"hash": "0825b85a1d0ca5c17f4c88354a8944b535fb3967fd0242a20c26d6cfe6d38b0b"
	},
	{
		"id": "c0df066f1afe",
		"ts": "2026-11-26T14:41:24.697Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 669877.91,
		"hash": "c0df066f1afe4f9b027dc7cfb5ae87164e2fef9f2ddf8ab17cfbcaa4cf1ade9b"
	},
	{
		"id": "c7d72a8727d4",
		"ts": "2026-11-26T14:41:24.943Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 858227.6,
		"hash": "c7d72a8727d4ccb8297ecf5e9d9c81d45656cb38f50e9970db1ea58b7fe3e724"
	},
	{
		"id": "a717ba63f7dd",
		"ts": "2026-11-26T14:41:25.188Z",
		"symbol": "FLOWER",
		"token": "0x3E12b9d6A4D12cd9b4a6d613872d0Eb32f68b380",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 212122.84,
		"hash": "a717ba63f7dd7dd5e1dbcca0bfd4f396f4488a701bc3a35751699ddab21a2e0a"
	},
	{
		"id": "39286182f4db",
		"ts": "2026-11-26T14:41:25.435Z",
		"symbol": "GOOGLc",
		"token": "0xb2000000000000000000002D0BA3164cc74f58B7",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1731869.37,
		"hash": "39286182f4db16bcb208d64093c555f75f8b76640371a0c8d8bbaf15482256cd"
	},
	{
		"id": "a0bc32210829",
		"ts": "2026-11-26T14:41:25.742Z",
		"symbol": "SNDKc",
		"token": "0xb200000000000000000000397293Cb8cda9a10c5",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1287418.66,
		"hash": "a0bc32210829a6c0995b62dc888164321e345311a3c2cd70fbde7a360bcedbca"
	},
	{
		"id": "f512a664ad3c",
		"ts": "2026-11-26T14:41:25.988Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 470109.8,
		"hash": "f512a664ad3c28b3b35c64a45eed5d08e0dd04cbaeb40b4792a5ea4025c03ec0"
	},
	{
		"id": "f9f86835e1e7",
		"ts": "2026-11-26T04:40:57.845Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 95092422.22,
		"hash": "f9f86835e1e7f559701c43b455c9627b2c90a28fd369de4b8148625c076142de"
	},
	{
		"id": "2aaa7b5aeac5",
		"ts": "2026-11-26T04:40:58.104Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 22841175.14,
		"hash": "2aaa7b5aeac520993a876c3c809f1c24378fdee41231b94972ad57a879feb714"
	},
	{
		"id": "553137d8b8cb",
		"ts": "2026-11-26T04:40:58.382Z",
		"symbol": "DEGEN",
		"token": "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 350087.16,
		"hash": "553137d8b8cb6aa08c4c13a795587e842bf6b49faa69051e29498535edabf95f"
	},
	{
		"id": "a9ef539c1d41",
		"ts": "2026-11-26T04:40:58.644Z",
		"symbol": "AERO",
		"token": "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3263509.42,
		"hash": "a9ef539c1d41dc5173980f9efda57c3127475cb07e821ca3027948588dc5c0f4"
	},
	{
		"id": "2bbbada589c2",
		"ts": "2026-11-26T04:40:58.894Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 383341.55,
		"hash": "2bbbada589c2c1e1fbb35893f7b8327ff410f0994c4c12e6127a8655a9fe948f"
	},
	{
		"id": "08470f368ea1",
		"ts": "2026-11-26T04:40:59.169Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 788134.69,
		"hash": "08470f368ea19539328fdb5b1a28781f562785c5a7e404818b9aed8ea8cf4e92"
	},
	{
		"id": "2da0d93abde4",
		"ts": "2026-11-26T04:40:59.424Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced"
		],
		"liquidityUsd": 2086358.43,
		"hash": "2da0d93abde4fb3a339193202b986e5fb54dd9130629960b00ec75e9c277866c"
	},
	{
		"id": "2cdd8909f459",
		"ts": "2026-11-26T04:40:59.674Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 1496263.45,
		"hash": "2cdd8909f459d8310d0f0583246d6725eac3e3dee18ab1833acfb1f40c7495eb"
	},
	{
		"id": "036b9e715f58",
		"ts": "2026-11-26T04:40:59.942Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 650761.29,
		"hash": "036b9e715f58bc77928d627c437ac4ae65f7f521e253b4c5e44371b96c6820ec"
	}
]
