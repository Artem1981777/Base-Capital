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
	"updatedAt": "2026-12-13T06:43:04.819Z",
	"tokensScored": 24261,
	"verdictsIssued": 24261,
	"safe": 20580,
	"risky": 1693,
	"likelyRug": 1988,
	"ticks": 1358
}

export const verdicts: AgentVerdict[] = [
	{
		"id": "687249101e2d",
		"ts": "2026-12-13T06:43:00.644Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 72738900.57,
		"hash": "687249101e2dfd43404a9b65cba6c425e58503edbc1ab21214f416a421787497"
	},
	{
		"id": "e38a307d4d6b",
		"ts": "2026-12-13T06:43:01.003Z",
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
		"liquidityUsd": 22080227.27,
		"hash": "e38a307d4d6b3e10613559ba41b2f9ef9ee8999d69082e06b5ee175263618af1"
	},
	{
		"id": "69a9d3ee3217",
		"ts": "2026-12-13T06:43:01.278Z",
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
		"liquidityUsd": 288911.26,
		"hash": "69a9d3ee321734b03f4b727fd24781762b7e76147bf4e9ee757863aa89909bd9"
	},
	{
		"id": "3350cd77b187",
		"ts": "2026-12-13T06:43:01.613Z",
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
		"liquidityUsd": 2395937.34,
		"hash": "3350cd77b1870a63b55c4e043cdc6e4ff4b2549b41b246b31523647125478981"
	},
	{
		"id": "72fd3f671529",
		"ts": "2026-12-13T06:43:01.806Z",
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
		"liquidityUsd": 433088.11,
		"hash": "72fd3f67152959d85724882d4eb7ea8d4dfc57df9728f3048fa85236585ba8ef"
	},
	{
		"id": "12a408de3f5d",
		"ts": "2026-12-13T06:43:02.006Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 676427.02,
		"hash": "12a408de3f5d62823cc414dbdefa442c60bd4406f8248856d770217a6cd1309c"
	},
	{
		"id": "1f9258b90d9f",
		"ts": "2026-12-13T06:43:02.227Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4524652.56,
		"hash": "1f9258b90d9fdc4bba30646dd95244b323fda02262ac1a153ab527331c10a4fd"
	},
	{
		"id": "11c274339b19",
		"ts": "2026-12-13T06:43:02.441Z",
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
		"liquidityUsd": 1909278.44,
		"hash": "11c274339b19eadc0b5f5b4465251d7406c7a95f7136e2a7906e928e1f2dff95"
	},
	{
		"id": "f9df0aff6caf",
		"ts": "2026-12-13T06:43:02.646Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 746429.35,
		"hash": "f9df0aff6cafc46cb7891c8389189cb543adfe5a48ebbeea739e06b9279d2db7"
	},
	{
		"id": "f7f969ab2c30",
		"ts": "2026-12-13T06:43:02.849Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 608309.84,
		"hash": "f7f969ab2c309727b71c6fb0798397029bcf091f6c5f7632cc30f3174b40ba67"
	},
	{
		"id": "3ff6bea10952",
		"ts": "2026-12-13T06:43:03.043Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 4524652.56,
		"hash": "3ff6bea109523265b98ad0f2491d1f8187fe3c538d72009fd1854ff449726a02"
	},
	{
		"id": "b2bd9a041793",
		"ts": "2026-12-13T06:43:03.232Z",
		"symbol": "LFI",
		"token": "0x3722264aB15a1dfCe5a5af89e6547F7949A8ABA3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 233557.92,
		"hash": "b2bd9a041793ad33cb0f574d97dc04db932151375224601b46ba0f93bdc616bc"
	},
	{
		"id": "c788a1727410",
		"ts": "2026-12-13T06:43:03.427Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 614940.86,
		"hash": "c788a1727410c6217167c93044877ac04bdce6dca74e5c3b9cecab0139a1c04b"
	},
	{
		"id": "d008a16fd124",
		"ts": "2026-12-13T06:43:03.644Z",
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
		"liquidityUsd": 653657.67,
		"hash": "d008a16fd12449516d668723c47610d8dfcc2aa6af5dbd2fce2b73343430fc41"
	},
	{
		"id": "7f2bb1b549a2",
		"ts": "2026-12-13T06:43:03.842Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2285277.34,
		"hash": "7f2bb1b549a27e331575776d09865197c1fc20866c594587d29a69cb7c3eb8c5"
	},
	{
		"id": "c1d8a91d5991",
		"ts": "2026-12-13T06:43:04.029Z",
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
		"liquidityUsd": 1450722.4,
		"hash": "c1d8a91d5991b561a50588a43de94bbc4716c273643de0eb011f0409137c4b5b"
	},
	{
		"id": "790043be3ccb",
		"ts": "2026-12-13T06:43:04.226Z",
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
		"liquidityUsd": 1087715.45,
		"hash": "790043be3ccb127f1d729ee46f2c031b294b471d2f87b1c946d602d95282fcd6"
	},
	{
		"id": "608d8d2356e7",
		"ts": "2026-12-13T06:43:04.419Z",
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
		"liquidityUsd": 6342649.07,
		"hash": "608d8d2356e7d37052c1289b104fe442afd162426181ab82af8d058f651eff3a"
	},
	{
		"id": "3da47e05e73d",
		"ts": "2026-12-13T06:43:04.612Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4212384.86,
		"hash": "3da47e05e73d4657dab42b663c8daacf16b35b247388dfd1dd60c27aa257882d"
	},
	{
		"id": "d1c3d64b2987",
		"ts": "2026-12-13T06:43:04.819Z",
		"symbol": "OpenAI",
		"token": "0x9d485f1943409ecD7C6bA188185Db2434Ed5FB07",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 10149595.75,
		"hash": "d1c3d64b2987aa8b58d0578df87f8175af61140d246f080f22e9a164325387d3"
	},
	{
		"id": "9c9d2cd2c3f1",
		"ts": "2026-12-12T16:26:06.780Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 72508351.12,
		"hash": "9c9d2cd2c3f18b5a99bb90b93e7e79578810872260cbb2c46555557ea19179dc"
	},
	{
		"id": "a98796e485a4",
		"ts": "2026-12-12T16:26:07.274Z",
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
		"liquidityUsd": 21913881.29,
		"hash": "a98796e485a466aa94aac552c14d9cf3e5938db72a99b533ead886e19050c27c"
	},
	{
		"id": "3ef54bd4bfc6",
		"ts": "2026-12-12T16:26:07.533Z",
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
		"liquidityUsd": 284440.69,
		"hash": "3ef54bd4bfc6260c0aa56ce0d8056a7d7d4b573ca77f1ac1822693340d925782"
	},
	{
		"id": "b0adc28ed0b3",
		"ts": "2026-12-12T16:26:07.798Z",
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
		"liquidityUsd": 2386416.76,
		"hash": "b0adc28ed0b32c5b853fef3dee02a1b9062d811adbc8a4e5f8749a5be054a392"
	},
	{
		"id": "4c44813515d8",
		"ts": "2026-12-12T16:26:08.066Z",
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
		"liquidityUsd": 428919.33,
		"hash": "4c44813515d84d19f1ba68ce82be413301b8937b15d50b2cacd95f3ff7f8e38e"
	},
	{
		"id": "2db7fd2a9873",
		"ts": "2026-12-12T16:26:08.324Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 671124.87,
		"hash": "2db7fd2a9873e17ee0ea7561391674333cf6f846e4de65380d6bb6365a706a98"
	},
	{
		"id": "f6f305f33d85",
		"ts": "2026-12-12T16:26:08.575Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4514167.56,
		"hash": "f6f305f33d85f33097fa0ccd3f67c9016938c6e871136efc7a032bb9697fd1a6"
	},
	{
		"id": "f3b10426c6e4",
		"ts": "2026-12-12T16:26:08.827Z",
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
		"liquidityUsd": 1910000.18,
		"hash": "f3b10426c6e434b7d51d35d513489b9c65e8a52536a11f46a004578d55d97cea"
	},
	{
		"id": "d1e1d50d8c37",
		"ts": "2026-12-12T16:26:09.120Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 585848.01,
		"hash": "d1e1d50d8c3757818e88e83f35577c52eb8f5e7b2efead968e2ff2f7668d5ad6"
	},
	{
		"id": "e71b76be2a91",
		"ts": "2026-12-12T16:26:09.366Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 22,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.56,
		"flags": [
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 4514167.56,
		"hash": "e71b76be2a917c1c35a5f4b24203f6335ed4d80c7db8af0b8151c0ad0d831844"
	},
	{
		"id": "465322d3fe01",
		"ts": "2026-12-12T16:26:09.696Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 738388.14,
		"hash": "465322d3fe01984bec388acf7d5f37fa1c81041fba403ea095a7f998f7b748ec"
	},
	{
		"id": "32906e20e34d",
		"ts": "2026-12-12T16:26:09.933Z",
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
		"liquidityUsd": 6125796.23,
		"hash": "32906e20e34da760816d4afbc54346992c5777ab0686b69e9200bd0c5bfac36a"
	},
	{
		"id": "7e64940761e3",
		"ts": "2026-12-12T16:26:10.167Z",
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
		"liquidityUsd": 680403.6,
		"hash": "7e64940761e3c73ddf63781dd83ee0112cbc412481c0ba8146e33493267881ef"
	},
	{
		"id": "d0f0262a84f2",
		"ts": "2026-12-12T16:26:10.412Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 615509.66,
		"hash": "d0f0262a84f2240729899fe852cb67634c2e3112e224d805fe2cd14ce3df399e"
	},
	{
		"id": "1def4ae4a9b6",
		"ts": "2026-12-12T16:26:10.648Z",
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
		"liquidityUsd": 1214889.2,
		"hash": "1def4ae4a9b6b4f929ad5aabc9d6dd3775eaf4f02dc8ee383407780dc967baf7"
	},
	{
		"id": "53e92df826a9",
		"ts": "2026-12-12T16:26:10.893Z",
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
		"liquidityUsd": 1254677.53,
		"hash": "53e92df826a9a506722cbf1d6829079f22ca2cf1d943d50e3214c5a98ad29a0c"
	},
	{
		"id": "48f91e74ca86",
		"ts": "2026-12-12T16:26:11.134Z",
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
		"liquidityUsd": 807056.29,
		"hash": "48f91e74ca869528f30c079601b4078d34d39abbf8b16998b0dabd48f88b6fdf"
	},
	{
		"id": "fc85f7b878aa",
		"ts": "2026-12-12T16:26:11.371Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 634299.11,
		"hash": "fc85f7b878aabcd7ea6b765d519b459b0ee1574b4368d5bdeaf5bf9493ef551c"
	},
	{
		"id": "7fe887d4ca04",
		"ts": "2026-12-12T16:26:11.621Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 662148.54,
		"hash": "7fe887d4ca04e5669a6652174172b7a1ad9518f23dea4c33ba9837bb54c50558"
	},
	{
		"id": "e95bd5c95d1e",
		"ts": "2026-12-12T01:06:20.138Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 71319749.8,
		"hash": "e95bd5c95d1ed5054463fc4b415ea4ad4477d5323d8f8c65cd7c6ce2576a6db7"
	},
	{
		"id": "faaefb51ed6c",
		"ts": "2026-12-12T01:06:20.719Z",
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
		"liquidityUsd": 20241806.19,
		"hash": "faaefb51ed6c07991e978fe1c28fe0c63611414b82773d2ef6ee43aa1c5b8afa"
	},
	{
		"id": "91c458d951ff",
		"ts": "2026-12-12T01:06:20.949Z",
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
		"liquidityUsd": 281897.68,
		"hash": "91c458d951ff022923c6de1e168490fdd4b06122f01b1569c850e308fb7dd545"
	},
	{
		"id": "95f6dab3170f",
		"ts": "2026-12-12T01:06:21.196Z",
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
		"liquidityUsd": 2350342.1,
		"hash": "95f6dab3170fa5482d48a55fb5e3856ac231cc2d6526c4e89eb376103df5cf6f"
	},
	{
		"id": "fab418093f56",
		"ts": "2026-12-12T01:06:21.441Z",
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
		"liquidityUsd": 418399.06,
		"hash": "fab418093f565cc1e38ade464745b0b868b0d732eb4c71b5f6c4cc9dd2db6052"
	},
	{
		"id": "1004183f9a62",
		"ts": "2026-12-12T01:06:21.757Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 664103.85,
		"hash": "1004183f9a629067590743ae997199066564b2b7af8749acd78ab46a331ec1e5"
	},
	{
		"id": "1991186848c5",
		"ts": "2026-12-12T01:06:22.016Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 2764112.75,
		"hash": "1991186848c5e919d9d4df0bba9efa7b0367aa58dc513c913d0844b47a119b3c"
	},
	{
		"id": "7012184635b3",
		"ts": "2026-12-12T01:06:22.253Z",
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
		"liquidityUsd": 1953568.75,
		"hash": "7012184635b3e6bee578a1aa027519cc234e4e41b30ed182a9fe2644e878499f"
	},
	{
		"id": "570f7f251047",
		"ts": "2026-12-12T01:06:22.487Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 618663.77,
		"hash": "570f7f25104793a274caaeb3980dfedb16a84598f34caa03d616eee3c9a0b84b"
	},
	{
		"id": "db5c8c5a5af5",
		"ts": "2026-12-12T01:06:22.716Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 22,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.56,
		"flags": [
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 4070845.27,
		"hash": "db5c8c5a5af53fe15a1a6037ea8389922ab6c7e0f13f2dd90ebb73ff5180ed59"
	},
	{
		"id": "2d23503dd55c",
		"ts": "2026-12-12T01:06:22.917Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 717739.36,
		"hash": "2d23503dd55c7c239b5551737ef0322a4ec9476d348649280f46c8f564378a56"
	},
	{
		"id": "56d832feb32f",
		"ts": "2026-12-12T01:06:23.118Z",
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
		"liquidityUsd": 6569267.08,
		"hash": "56d832feb32f9efd6c9549d14aa92bfd7b4962ce1ad6e7f346c11042857a8a1d"
	},
	{
		"id": "3fd6b23fcf4f",
		"ts": "2026-12-12T01:06:23.326Z",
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
		"liquidityUsd": 1214162.81,
		"hash": "3fd6b23fcf4fadf550d121cbd4846cc4c7be2ad8062d21210159b7c750b2f41f"
	},
	{
		"id": "b986fd921830",
		"ts": "2026-12-12T01:06:23.536Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 652789.51,
		"hash": "b986fd9218305a3cca0e9dd9640b2a4810fdb4c27a43ac1ae2699ede900fe0c1"
	},
	{
		"id": "8c29734590d1",
		"ts": "2026-12-12T01:06:23.743Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 663331.58,
		"hash": "8c29734590d17fba122d718dedda1660849174de8cf369b0ce0969ede763d6ac"
	},
	{
		"id": "0cd3b220f7a1",
		"ts": "2026-12-12T01:06:23.977Z",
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
		"liquidityUsd": 689275.04,
		"hash": "0cd3b220f7a131109458f27f55f43a73c37d7779bcf17db5a658c668d062377b"
	},
	{
		"id": "97fe8b784098",
		"ts": "2026-12-12T01:06:24.178Z",
		"symbol": "PROS",
		"token": "0x8B7DdE054BE9D180c1Be7FaE0874697374A49832",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 918828.15,
		"hash": "97fe8b7840983d0fe89498262b5ac317e7eada12394f0ad37604eee329dea232"
	},
	{
		"id": "7f9a9815a22f",
		"ts": "2026-12-12T01:06:24.381Z",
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
		"liquidityUsd": 1813714.23,
		"hash": "7f9a9815a22fff990b91feef1358abd6469eb26949369da0b4bbe2cfba5fd9cb"
	},
	{
		"id": "0c89bde69d6c",
		"ts": "2026-12-12T01:06:24.580Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2471665.19,
		"hash": "0c89bde69d6c65b183d98395f9bdbf61cbf291e85924b346393a907317fa8f41"
	},
	{
		"id": "ad01dd9423e4",
		"ts": "2026-12-11T07:32:49.490Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 70568821.01,
		"hash": "ad01dd9423e43351693c6f649d7168f243026779c9dabf2474f9580a61964065"
	},
	{
		"id": "5cc26cf0313c",
		"ts": "2026-12-11T07:32:49.736Z",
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
		"liquidityUsd": 20121660.69,
		"hash": "5cc26cf0313c4fb097f6e4d7f0b9dd67ae4862d515406ef08bb1f34defe904b4"
	},
	{
		"id": "9a754b3dcf60",
		"ts": "2026-12-11T07:32:49.983Z",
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
		"liquidityUsd": 280870.5,
		"hash": "9a754b3dcf6066b701f90bd8807c6c9f465216d1809ae47b1ad57ce1ab31019d"
	},
	{
		"id": "1d9569c6c33c",
		"ts": "2026-12-11T07:32:50.216Z",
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
		"liquidityUsd": 2319927.92,
		"hash": "1d9569c6c33c82c60f46751e324cc6866cb94373193d303dd034f6d8ac256522"
	},
	{
		"id": "0922a0548e91",
		"ts": "2026-12-11T07:32:50.460Z",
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
		"liquidityUsd": 417517.24,
		"hash": "0922a0548e919e053f97ef9276425fb1c561cdbf26b2e135e28c3db3dd9dcb54"
	},
	{
		"id": "3be9e734def2",
		"ts": "2026-12-11T07:32:50.706Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 666380.4,
		"hash": "3be9e734def2098fb419a9deb986a819900f1c60dbb49748a09d833c9001e8e4"
	},
	{
		"id": "2188750b82df",
		"ts": "2026-12-11T07:32:50.977Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 85089.87,
		"hash": "2188750b82dfe08e66e99611a8c00c4657d8de5f5147dc429995ecf6a7b6bd1f"
	},
	{
		"id": "7bbe4ec0b64f",
		"ts": "2026-12-11T07:32:51.210Z",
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
		"liquidityUsd": 1556990.12,
		"hash": "7bbe4ec0b64fd6729b9e2afec8df688ebc59540b542f37049a504e4ddb40b447"
	},
	{
		"id": "d46ec0ace4b2",
		"ts": "2026-12-11T07:32:51.454Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 711770.13,
		"hash": "d46ec0ace4b251a6e28d11cb6cd7688045dd31aef50a7afe0142b6d14fb004c9"
	},
	{
		"id": "13a8e849f26e",
		"ts": "2026-12-11T07:32:51.688Z",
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
		"liquidityUsd": 6044366.65,
		"hash": "13a8e849f26e0161af19c250ddfae220db67d2cb283c96598f81b81cc4aa6c3c"
	},
	{
		"id": "a833e5ca6938",
		"ts": "2026-12-11T07:32:51.917Z",
		"symbol": "SAPIEN",
		"token": "0xC729777d0470F30612B1564Fd96E8Dd26f5814E3",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 645689.42,
		"hash": "a833e5ca6938899f7bfbe7fafd9796bab8c987b93bdc937177ede052efb70ef7"
	},
	{
		"id": "0f190f02b3b0",
		"ts": "2026-12-11T07:32:52.145Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 723245.43,
		"hash": "0f190f02b3b0378b224fbe7562307eaf56b1480c1de99ddf00175716cdfe5d39"
	},
	{
		"id": "dd975807f7cf",
		"ts": "2026-12-11T07:32:52.372Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 683674.87,
		"hash": "dd975807f7cf87bbd231f8dc9dc72719fa2192dc889b9c551972019a57802d2b"
	},
	{
		"id": "14bf22020f52",
		"ts": "2026-12-11T07:32:52.593Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 646170.54,
		"hash": "14bf22020f525f2fef51ffa57a0f23333ee099ed534ee09a160938d521868077"
	},
	{
		"id": "7f209b18d7b8",
		"ts": "2026-12-11T07:32:52.820Z",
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
		"liquidityUsd": 2098997.49,
		"hash": "7f209b18d7b84cfdd0b74e4721fc2e1c4038875051b4f782d2c0b5689c1a1dfe"
	},
	{
		"id": "25f1b8186bca",
		"ts": "2026-12-11T07:32:53.037Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1182216.95,
		"hash": "25f1b8186bca83a7d2130efdc29e8932a0f7979816bacb39373049e7790a2200"
	},
	{
		"id": "19b529e5a7b7",
		"ts": "2026-12-11T07:32:53.264Z",
		"symbol": "METAc",
		"token": "0xb2000000000000000000008bC8786B856E61707C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1105905.11,
		"hash": "19b529e5a7b70158559d383b5edcf5ea18a2fe364125dad61e9a381d7ee93bd5"
	},
	{
		"id": "1f7afa715d45",
		"ts": "2026-12-11T07:32:53.478Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2871343.29,
		"hash": "1f7afa715d457b6d2c14d82bd2bb291c58be099133d36705e73cb7d2e8ac1f6e"
	},
	{
		"id": "14be6cf6fc83",
		"ts": "2026-12-11T07:32:53.704Z",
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
		"liquidityUsd": 1033100.34,
		"hash": "14be6cf6fc83e08880b14b4bd6e64df02145ba9f22801ba29ce7a833fb7e41e0"
	},
	{
		"id": "9ba1b0bb26ea",
		"ts": "2026-12-11T07:32:53.924Z",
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
		"liquidityUsd": 1092395.09,
		"hash": "9ba1b0bb26ea5eaeb3cc0ff3ac2c367da2f8b8ba8e2302023b504dc77277076c"
	},
	{
		"id": "f154fb1f2350",
		"ts": "2026-12-10T14:59:57.691Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 71358293.81,
		"hash": "f154fb1f23502fd63b55344b9a6b3e4d4b6607231694a5fe5ed5be8c59ad7ed1"
	},
	{
		"id": "c13287f08eaa",
		"ts": "2026-12-10T14:59:58.122Z",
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
		"liquidityUsd": 20003374.95,
		"hash": "c13287f08eaafe131572a6ae3b2f9091d1e6f64743dbb3934e951c64db3b5e82"
	},
	{
		"id": "809d5049f116",
		"ts": "2026-12-10T14:59:58.592Z",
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
		"liquidityUsd": 289720.53,
		"hash": "809d5049f1167740d448e4849d2694be257e86a313f4c4e13d2cb14395a0b542"
	},
	{
		"id": "7656d0aca2b2",
		"ts": "2026-12-10T14:59:58.837Z",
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
		"liquidityUsd": 2367962.78,
		"hash": "7656d0aca2b26657f1dd95d7ab37174a444d88bcacb2d8432090bd54e262700c"
	},
	{
		"id": "6a4e92a08686",
		"ts": "2026-12-10T14:59:59.076Z",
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
		"liquidityUsd": 429135.45,
		"hash": "6a4e92a08686a60086a88808b9ed19333c92e4e03c1dc3cb2faea6b7dfde2633"
	},
	{
		"id": "3e680257da71",
		"ts": "2026-12-10T14:59:59.343Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 682507.24,
		"hash": "3e680257da71ddd5f2b666b97bb4faf4a41fce6f3aee2bea4e056e8712dc6c32"
	},
	{
		"id": "3b22f2e18e95",
		"ts": "2026-12-10T14:59:59.580Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 85428.13,
		"hash": "3b22f2e18e9596825b1904a006a400c75b2a7ef78419b59e09be0883d4898af6"
	},
	{
		"id": "cfe8d4c9b427",
		"ts": "2026-12-10T14:59:59.825Z",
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
		"liquidityUsd": 1435904.69,
		"hash": "cfe8d4c9b427e45027b3876704220c9e76ea72c130a863bddef179da7fdfef34"
	},
	{
		"id": "849ced1a456c",
		"ts": "2026-12-10T15:00:00.058Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 688212.9,
		"hash": "849ced1a456c27fe81450287527cb6337a9b0b9232b374898501fff00c7bfa7b"
	},
	{
		"id": "2d6904722d7b",
		"ts": "2026-12-10T15:00:00.304Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 22,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.56,
		"flags": [
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 4224213.12,
		"hash": "2d6904722d7b402e690b8787ce171c9570f2a844c811d6ef31ec860a37aa2dd2"
	},
	{
		"id": "03e4d6107b8d",
		"ts": "2026-12-10T15:00:00.539Z",
		"symbol": "SNDKc",
		"token": "0xb200000000000000000000397293Cb8cda9a10c5",
		"score": 8,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.84,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 1063116.83,
		"hash": "03e4d6107b8d030f99716aedcb77d82ccebef0e10b540bf386869bc7af55c717"
	},
	{
		"id": "b5153d424c5b",
		"ts": "2026-12-10T15:00:00.779Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 716128.58,
		"hash": "b5153d424c5bdc615d8fef90e389fd8e8163d842d93d2696d982d0cf1b2bd5c1"
	},
	{
		"id": "0435849e62f4",
		"ts": "2026-12-10T15:00:01.013Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 1174806.8,
		"hash": "0435849e62f439c81890dcc586c7e1be7ff52540dab10817a262e190d396d103"
	},
	{
		"id": "2f3a5e576fa4",
		"ts": "2026-12-10T15:00:01.260Z",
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
		"liquidityUsd": 6636539.27,
		"hash": "2f3a5e576fa450e977283a5962d38a6d51b3630256732045fd35c850c2b60cad"
	},
	{
		"id": "903b089d57dd",
		"ts": "2026-12-10T15:00:01.506Z",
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
		"liquidityUsd": 750345.85,
		"hash": "903b089d57dd7eec31d46aa22ff074a95a7426cc3145b2aa53ccb2f3c63f60d2"
	},
	{
		"id": "64d1f5db7225",
		"ts": "2026-12-10T15:00:01.743Z",
		"symbol": "SAPIEN",
		"token": "0xC729777d0470F30612B1564Fd96E8Dd26f5814E3",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 638365.2,
		"hash": "64d1f5db7225f6b3d9324a6399816fe1b698302c0663b0ddc3cb53ad9ceb3780"
	},
	{
		"id": "6240764b1cdc",
		"ts": "2026-12-10T15:00:01.978Z",
		"symbol": "METAc",
		"token": "0xb2000000000000000000008bC8786B856E61707C",
		"score": 8,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.84,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 1099989.51,
		"hash": "6240764b1cdc9eb6923209fb66e7d12febc3990ef117f7b0e190fa05336eb37a"
	},
	{
		"id": "ba2191e2abed",
		"ts": "2026-12-10T15:00:02.222Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 632657.44,
		"hash": "ba2191e2abedb46359245f783b2829dfcaf803288da3b81ec2065f57ff4e7a18"
	},
	{
		"id": "86f7e9893f2f",
		"ts": "2026-12-10T15:00:02.626Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 126975.79,
		"hash": "86f7e9893f2f40aa357889d80be221a1edd28bf07bfd2209ae74a483eaabc974"
	},
	{
		"id": "22ed7be6b761",
		"ts": "2026-12-10T00:33:18.632Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 75100828.91,
		"hash": "22ed7be6b761a38ed25e49cc094cec1c4e77a033658cd9f52f9ae14ce5b460c6"
	},
	{
		"id": "2e02ea735593",
		"ts": "2026-12-10T00:33:19.051Z",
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
		"liquidityUsd": 20433033.77,
		"hash": "2e02ea735593aabd8235464baf9abbd3fbb62db184ad416a45fd7a975d9640b6"
	},
	{
		"id": "9ef48b5e2a81",
		"ts": "2026-12-10T00:33:19.322Z",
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
		"liquidityUsd": 293271.61,
		"hash": "9ef48b5e2a814a00021b7d3e9e0782a0550443519095979f721f06ed9f0d4518"
	},
	{
		"id": "6cbc8e554332",
		"ts": "2026-12-10T00:33:19.557Z",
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
		"liquidityUsd": 2409239.6,
		"hash": "6cbc8e5543324e6dfc915abbd3947112412aa5ee016e2ec0fde4a2c8d335ad46"
	},
	{
		"id": "fa79402d26ff",
		"ts": "2026-12-10T00:33:19.782Z",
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
		"liquidityUsd": 447782.07,
		"hash": "fa79402d26ffe845eeaf61791e719c8600e5dd8517e9aaa20351efa0ceaecc6d"
	},
	{
		"id": "3d5eb7b4d302",
		"ts": "2026-12-10T00:33:20.014Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 689732.74,
		"hash": "3d5eb7b4d302f2e91db4924f5317df4431772341cdbf162885a21305b8fe2d9d"
	},
	{
		"id": "af521222d94f",
		"ts": "2026-12-10T00:33:20.246Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 85428.04,
		"hash": "af521222d94f4666bbaa51abc3c8150c8cea98a37fc63ac3a58d9eea7018a004"
	},
	{
		"id": "31b463b282e8",
		"ts": "2026-12-10T00:33:20.468Z",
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
		"liquidityUsd": 1391794.65,
		"hash": "31b463b282e8ae35941e89781503218d3bcc9ab636ac9231809d846349f84a69"
	},
	{
		"id": "fdd8e10d89f0",
		"ts": "2026-12-10T00:33:20.909Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 679621.99,
		"hash": "fdd8e10d89f075807bce0703c9a0aa8c4b86dda75f2e3e83b6d9621032129ce1"
	},
	{
		"id": "154b3d33d41e",
		"ts": "2026-12-10T00:33:21.135Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 121944.04,
		"hash": "154b3d33d41e6da44fad03b6c0c4c4cc2dde565cad62891c458797e6ec3a946e"
	},
	{
		"id": "3befc39cddc4",
		"ts": "2026-12-10T00:33:21.364Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 744183.33,
		"hash": "3befc39cddc42d9057f27e887095ead36a32a1c8796b9bdd17e0d06c27812832"
	},
	{
		"id": "fb7060f9d38d",
		"ts": "2026-12-10T00:33:21.585Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2738646.71,
		"hash": "fb7060f9d38d932403d68d4146da20541a6d3fea3ddf741478be63f56635b30c"
	},
	{
		"id": "12914aaeb241",
		"ts": "2026-12-10T00:33:21.811Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 768858.94,
		"hash": "12914aaeb241c40d2ac920f157de1d97a35c98c298b8c1cac81e5581b12d0ce3"
	},
	{
		"id": "bc1ffe1effa3",
		"ts": "2026-12-10T00:33:22.019Z",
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
		"liquidityUsd": 125606.52,
		"hash": "bc1ffe1effa34dad64181b0a920811d86fba43cda0dd73870149f3a846660924"
	},
	{
		"id": "e8a2f8a5ad60",
		"ts": "2026-12-10T00:33:22.255Z",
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
		"liquidityUsd": 1091499.63,
		"hash": "e8a2f8a5ad605f456d1a20970655baeaf881dffa233c3dfb8359d98831fe542a"
	},
	{
		"id": "458f69e40340",
		"ts": "2026-12-10T00:33:22.460Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 4378760.77,
		"hash": "458f69e4034019d59a835c811de7b80b82fcf2451fc5ff83c8a7b301f3d58c54"
	},
	{
		"id": "4339b273e551",
		"ts": "2026-12-10T00:33:22.687Z",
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
		"liquidityUsd": 6546205.74,
		"hash": "4339b273e5510bb43a401f7430abce8a41cb2926671eb0f159a90c28f7adc0b4"
	},
	{
		"id": "7e44783c4a1f",
		"ts": "2026-12-10T00:33:22.907Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 640259.6,
		"hash": "7e44783c4a1ffe09a3ba6055c24f5d5b761a0981bab97c2b5e253edad085cd5f"
	},
	{
		"id": "9728e5625ebd",
		"ts": "2026-12-09T09:24:33.173Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 72862361.92,
		"hash": "9728e5625ebde2f47571a807c914bd89ed6909df47019b6a71be5f3e122b2f74"
	},
	{
		"id": "c49d42b6aceb",
		"ts": "2026-12-09T09:24:33.485Z",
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
		"liquidityUsd": 19620574.65,
		"hash": "c49d42b6aceb92d010d6a312e99f8f70314053977b2594ec92f40d4be4be2ef4"
	},
	{
		"id": "749a08f90dd5",
		"ts": "2026-12-09T09:24:33.696Z",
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
		"liquidityUsd": 281387.07,
		"hash": "749a08f90dd59f889b3a62475fe5f28805d2c732643cf22cc4a7b9c27475c62d"
	},
	{
		"id": "2a25ab70b087",
		"ts": "2026-12-09T09:24:33.892Z",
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
		"liquidityUsd": 2313952.76,
		"hash": "2a25ab70b0871d15c90b2f1bfa3defdb288f8a0b4b792e3c09ec31f37b0ed2ed"
	},
	{
		"id": "13a7d693a9d6",
		"ts": "2026-12-09T09:24:34.113Z",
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
		"liquidityUsd": 430066.46,
		"hash": "13a7d693a9d604cb990105e2c20b565c295460740806618e9f5960aa8d24d4fd"
	},
	{
		"id": "f8a05122155b",
		"ts": "2026-12-09T09:24:34.313Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 674458.26,
		"hash": "f8a05122155b0a53b06af9f69853361dc51a12cdfac614759a91262e856489e8"
	},
	{
		"id": "6c83c6f1d267",
		"ts": "2026-12-09T09:24:34.515Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4228257.07,
		"hash": "6c83c6f1d2677d36f060e7194e22ec98f8d58b74b47d6839bb7444ff87baa151"
	},
	{
		"id": "8f8da4b40542",
		"ts": "2026-12-09T09:24:34.795Z",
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
		"liquidityUsd": 1315868.84,
		"hash": "8f8da4b405421a168b59d6a65cf8846db23f832720cbeb0567cb2d6ce58071ca"
	},
	{
		"id": "6b9c50e55253",
		"ts": "2026-12-09T09:24:35.016Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 155854.93,
		"hash": "6b9c50e5525335f9333c20ce63cb4979a38597d1ad4354150eca5767f232a127"
	},
	{
		"id": "12c740a6f409",
		"ts": "2026-12-09T09:24:35.213Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 764149.73,
		"hash": "12c740a6f4094f30cd2d7e95b75d2e09073e90a786d58c6d61741367eabe9cf8"
	},
	{
		"id": "2ca5d7412d65",
		"ts": "2026-12-09T09:24:35.403Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3446176.63,
		"hash": "2ca5d7412d65ec1fab087c4aa641d2dbf1d9686f4a632597d352941cd04927fa"
	},
	{
		"id": "7488ae1aa52f",
		"ts": "2026-12-09T09:24:35.600Z",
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
		"liquidityUsd": 6191010.98,
		"hash": "7488ae1aa52fb76e739e865091bdd92988f1472e64f12538c4304b1684d82e55"
	},
	{
		"id": "640cc96f2eeb",
		"ts": "2026-12-09T09:24:35.793Z",
		"symbol": "VEIL",
		"token": "0x767A739D1A152639e9Ea1D8c1BD55FDC5B217D7f",
		"score": 80,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.6,
		"flags": [
			"medium_liquidity",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 27135.66,
		"hash": "640cc96f2eeb2096102ad4ce16597a1470f124bd2bf7d062902d16d2d6dd80ad"
	},
	{
		"id": "db6a5926cb45",
		"ts": "2026-12-09T09:24:35.993Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 729483.06,
		"hash": "db6a5926cb45a3d6728f2b2709ec5d1b7a068393b7aa35f38dfa5764edc2ce8f"
	},
	{
		"id": "c01c00f51c11",
		"ts": "2026-12-09T09:24:36.199Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 663852.3,
		"hash": "c01c00f51c11c8b020b869a44d19ee20e9999b7c80c2d2632c1fa72bcebc1212"
	},
	{
		"id": "7a58809c5114",
		"ts": "2026-12-09T09:24:36.387Z",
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
		"liquidityUsd": 132392.47,
		"hash": "7a58809c5114590076fbd4291dc0481bd8279df364e4f79b66847ab47ff0d3a8"
	},
	{
		"id": "90d00bf3adf9",
		"ts": "2026-12-09T09:24:36.593Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1495917.87,
		"hash": "90d00bf3adf902346ce6b5e9f2bac61fc0bfe9668230d451dd3ba731c29014ff"
	},
	{
		"id": "249d34bbb5b9",
		"ts": "2026-12-09T09:24:36.786Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 4228257.07,
		"hash": "249d34bbb5b9b830d8ddbad36c6b32045d751956019058f855558717daa9cb50"
	},
	{
		"id": "edd447c956a8",
		"ts": "2026-12-09T09:24:36.974Z",
		"symbol": "METAc",
		"token": "0xb2000000000000000000008bC8786B856E61707C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1160123.15,
		"hash": "edd447c956a86c68c298629c1242372f6e7c1a64517167ab4257c39b64d43c0b"
	},
	{
		"id": "e21a8f11b756",
		"ts": "2026-12-08T23:01:20.684Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 72352645.24,
		"hash": "e21a8f11b7566b2b2a111a638dfae7e8e19ed20f3d028bcbf57f2f353c3dfb4b"
	},
	{
		"id": "e6992e4d34b5",
		"ts": "2026-12-08T23:01:20.916Z",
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
		"liquidityUsd": 19345074.16,
		"hash": "e6992e4d34b5af6bbfd91b7e08e6457a62a73f5bed5faf9359e32348b4edd71d"
	},
	{
		"id": "e13f1d10acbf",
		"ts": "2026-12-08T23:01:21.141Z",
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
		"liquidityUsd": 291209.14,
		"hash": "e13f1d10acbfc196ff878314bd6a6a16342c0bdb861be265b9fbb2a4e58a2e24"
	},
	{
		"id": "1c6e07547acf",
		"ts": "2026-12-08T23:01:21.345Z",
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
		"liquidityUsd": 2336192.83,
		"hash": "1c6e07547acf034cbc840a8e7d9d0c5979b10b02805b09e783d2291e51d0cbd9"
	},
	{
		"id": "7d2895ca8f34",
		"ts": "2026-12-08T23:01:21.587Z",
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
		"liquidityUsd": 425522.26,
		"hash": "7d2895ca8f343b728c09f207a8bfbe5835691dc00405a3aefab783d0403ab549"
	},
	{
		"id": "eddb55ee1151",
		"ts": "2026-12-08T23:01:21.832Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 678281.38,
		"hash": "eddb55ee115169511492f1675675a96e7c996b3886954419c0c33d4417a9895b"
	},
	{
		"id": "e13f8dc258a1",
		"ts": "2026-12-08T23:01:22.044Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 85420.58,
		"hash": "e13f8dc258a1fcc8ed50254793fcd4531d305d3d1b53e3558dc10fa9df1cb595"
	},
	{
		"id": "0f99cdf6e053",
		"ts": "2026-12-08T23:01:22.273Z",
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
		"liquidityUsd": 1174673.62,
		"hash": "0f99cdf6e0537b8587dbce4d662871cbf4a4cd96c3431aed3e09c96abc477873"
	},
	{
		"id": "cb3527f92f9a",
		"ts": "2026-12-08T23:01:22.484Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 149720.51,
		"hash": "cb3527f92f9a9c76830ad6a31cf350ddb09f195b463fbde615e15b7cebd414cc"
	},
	{
		"id": "a36aaeee194b",
		"ts": "2026-12-08T23:01:22.682Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 685120.4,
		"hash": "a36aaeee194be574c1c685eb7ed57d2b1cad222e0fc8208efab8cb6e08e5fbb8"
	},
	{
		"id": "6b449fa2ea15",
		"ts": "2026-12-08T23:01:22.886Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 726013.88,
		"hash": "6b449fa2ea15eb037d59bd684fe10e6e07b0b747df5a666a059e499b4ea8c18d"
	},
	{
		"id": "9defc34e01dd",
		"ts": "2026-12-08T23:01:23.121Z",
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
		"liquidityUsd": 6172508.09,
		"hash": "9defc34e01ddd0ff67eb9b636ce4768462d89e3c42f6ed6935d3c22e382f9c3f"
	},
	{
		"id": "78ca4f2b02d6",
		"ts": "2026-12-08T23:01:23.404Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3307162.38,
		"hash": "78ca4f2b02d689c23a7874f6c99a47a1e805686b38e018036ae3cf7912aee301"
	},
	{
		"id": "dcbde76a2392",
		"ts": "2026-12-08T23:01:23.604Z",
		"symbol": "VEIL",
		"token": "0x767A739D1A152639e9Ea1D8c1BD55FDC5B217D7f",
		"score": 80,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.6,
		"flags": [
			"medium_liquidity",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 26893.32,
		"hash": "dcbde76a2392fa128a2da2c4b7bd6358d88d8e3a8f413c1a9d2e877f2c1723a0"
	},
	{
		"id": "e25f57d4c7aa",
		"ts": "2026-12-08T23:01:23.849Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 4268976.43,
		"hash": "e25f57d4c7aa745cf21a8c5c0620806a0b6f41cd2f717559e6aa0fbb99c463bf"
	},
	{
		"id": "225e91f1a745",
		"ts": "2026-12-08T23:01:24.096Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 654842.67,
		"hash": "225e91f1a745547f6375bca44d3b8301ae4cf97b02235aa20df1010fdaa55bd7"
	},
	{
		"id": "1f6dfcc4a393",
		"ts": "2026-12-08T23:01:24.332Z",
		"symbol": "METAc",
		"token": "0xb2000000000000000000008bC8786B856E61707C",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1160284.74,
		"hash": "1f6dfcc4a3930203b8745ad1c7e391ac8fa5aadef1e78f778b8785f817beaf53"
	},
	{
		"id": "ac0e8727ad74",
		"ts": "2026-12-08T23:01:24.546Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 619362.85,
		"hash": "ac0e8727ad742001e1c62738a26ac0466d0dbd0d448fa8bed9c8d2750afdf686"
	},
	{
		"id": "24e8cd3d71ee",
		"ts": "2026-12-08T23:01:24.767Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 6196618.2,
		"hash": "24e8cd3d71ee53d7a2cc6884ece95e832fd7fa0aa2eef232f460ee32d3162494"
	},
	{
		"id": "4b6acadf4bb5",
		"ts": "2026-12-08T11:36:32.179Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 73287742.64,
		"hash": "4b6acadf4bb5d27b93aca1a80708f9859ce3a9d3b60e142d8a85aa1ee045bdb8"
	},
	{
		"id": "03cd8b0222f7",
		"ts": "2026-12-08T11:36:32.505Z",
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
		"liquidityUsd": 19504923.78,
		"hash": "03cd8b0222f7747c91c664d7975f4d63d222d85202de3f3b21de0357a8a05ea3"
	},
	{
		"id": "f852e3deddb5",
		"ts": "2026-12-08T11:36:32.737Z",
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
		"liquidityUsd": 291341.13,
		"hash": "f852e3deddb5ce654738c16d42dcf9b79832f27577d1043c4aaac56f514f97bb"
	},
	{
		"id": "b2bcd1a28efd",
		"ts": "2026-12-08T11:36:32.937Z",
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
		"liquidityUsd": 2337097.35,
		"hash": "b2bcd1a28efdda62a2a6a0de11ebfefcaf8bd8d2313aa80bf521c62db4519d1f"
	},
	{
		"id": "c9c79216e46d",
		"ts": "2026-12-08T11:36:33.147Z",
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
		"liquidityUsd": 279173.59,
		"hash": "c9c79216e46d9389d281c1884bdc49366b4d339078aa62688c8bc378594615aa"
	},
	{
		"id": "4a5f7f0fd028",
		"ts": "2026-12-08T11:36:33.333Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 696223.97,
		"hash": "4a5f7f0fd028a4a32a0890c7bd26e38ef4986553f419ccf3be93d0285925afe8"
	},
	{
		"id": "41bb6ba7ec62",
		"ts": "2026-12-08T11:36:33.527Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 85420.18,
		"hash": "41bb6ba7ec627ce1f088f4c644e6a73a4d2573e0d2bbb091bdc8c5b02d897850"
	},
	{
		"id": "83c9968eefa2",
		"ts": "2026-12-08T11:36:33.726Z",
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
		"liquidityUsd": 1196671.27,
		"hash": "83c9968eefa253af4d2b5a7dd883dc6ebf848ea5e6c0e1a41427fe778e50c9b1"
	},
	{
		"id": "8ae5bc3ebc02",
		"ts": "2026-12-08T11:36:33.939Z",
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
		"liquidityUsd": 39883867.54,
		"hash": "8ae5bc3ebc02af7a50719ec2503afeed8883f6eb05c1e9ec194e75fdd14c8342"
	},
	{
		"id": "6a558d57acdf",
		"ts": "2026-12-08T11:36:34.248Z",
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
		"liquidityUsd": 6249538.99,
		"hash": "6a558d57acdf68b4eeb466e29873c8a3c4d53de0d7b9df3fe2dde4ab2f20a180"
	},
	{
		"id": "557999455f3e",
		"ts": "2026-12-08T11:36:34.449Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 4216493.8,
		"hash": "557999455f3e2f5c34ae36beb1658148f8efa1c6ecc8e2bde2d01e3614c6eba5"
	},
	{
		"id": "c376a1b58dfd",
		"ts": "2026-12-08T11:36:34.782Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 713278.52,
		"hash": "c376a1b58dfdb62b16323ec1ca8c4c2775005115916659b49d222d7b5409f15f"
	},
	{
		"id": "6d99d5e49bc0",
		"ts": "2026-12-08T11:36:35.022Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 632496.29,
		"hash": "6d99d5e49bc0050afac635caaab87bf89cdccaf534149a00a4bf184a148653cf"
	},
	{
		"id": "853f9ad094bf",
		"ts": "2026-12-08T11:36:35.646Z",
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
		"liquidityUsd": 1048097.58,
		"hash": "853f9ad094bf32b9f1b8e7b48dc7f0f178852fc22d09ab010e1670e7bc520d4f"
	},
	{
		"id": "4240bbd56d0a",
		"ts": "2026-12-08T11:36:35.836Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3524518.11,
		"hash": "4240bbd56d0a214c7fc39f63fdd74e3b0cd34a480eb73938d9c67fb406693c0a"
	},
	{
		"id": "0ce075a87c09",
		"ts": "2026-12-08T11:36:36.039Z",
		"symbol": "VEIL",
		"token": "0x767A739D1A152639e9Ea1D8c1BD55FDC5B217D7f",
		"score": 80,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.6,
		"flags": [
			"medium_liquidity",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 29162,
		"hash": "0ce075a87c096cfae0883791be57330503812c63009ee3f1538daab18cbaff0f"
	},
	{
		"id": "2310791731ca",
		"ts": "2026-12-08T11:36:36.231Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 690734.36,
		"hash": "2310791731ca264dc8ab8da8bca9522786166a30a31437e8b305f737d1f9e2aa"
	},
	{
		"id": "771611f9469b",
		"ts": "2026-12-08T11:36:36.428Z",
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
		"liquidityUsd": 641207.43,
		"hash": "771611f9469bbe4e5efba61b9878998cf4cb78219d397738e2555ab6cb14c6ac"
	},
	{
		"id": "754b3b0ddd52",
		"ts": "2026-12-08T11:36:36.653Z",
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
		"liquidityUsd": 1880701.24,
		"hash": "754b3b0ddd524d5554525cdb59eb8d09815ad0564ff72311c914401e7fdb70f4"
	},
	{
		"id": "e5113e02793c",
		"ts": "2026-12-08T00:19:15.025Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 72275613.32,
		"hash": "e5113e02793c916372d393826aa97fc924b4a019658362645450a1179d8fbb0f"
	},
	{
		"id": "2cdf89e8f50e",
		"ts": "2026-12-08T00:19:15.300Z",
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
		"liquidityUsd": 19209669.04,
		"hash": "2cdf89e8f50eef69be2b9d90bb0dfb112cbd00b950430f42d18d67c6245043a9"
	},
	{
		"id": "1f271c72195c",
		"ts": "2026-12-08T00:19:15.615Z",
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
		"liquidityUsd": 286179.83,
		"hash": "1f271c72195ce37194084742b376bc37216a5bf042c31a869aac3bd1d68f7a95"
	},
	{
		"id": "03640fdc7b45",
		"ts": "2026-12-08T00:19:15.889Z",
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
		"liquidityUsd": 2344641.75,
		"hash": "03640fdc7b45fdfe5a9b8fa0ebd2ea441445b4ccd7f41571f7436f39344cbbab"
	},
	{
		"id": "56ff0b804e7c",
		"ts": "2026-12-08T00:19:16.127Z",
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
		"liquidityUsd": 274337.03,
		"hash": "56ff0b804e7c0d5bcdfc77cd885d7498d7782b265b4fd2eee4b939dc9d8f794a"
	},
	{
		"id": "9b8846dd5175",
		"ts": "2026-12-08T00:19:16.396Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 694504.71,
		"hash": "9b8846dd5175f7e9d00d562addb7c95532f6f4d2f311ce17866ed1beb8043fae"
	},
	{
		"id": "586a645a295e",
		"ts": "2026-12-08T00:19:16.703Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 85421.81,
		"hash": "586a645a295ede2f22c5935436d16dc67e3d0f0f5e6b8d4556b11e9e4aadfc84"
	},
	{
		"id": "a627e5670494",
		"ts": "2026-12-08T00:19:16.943Z",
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
		"liquidityUsd": 1103295.4,
		"hash": "a627e5670494b639ce458ee5806d9dfd65b04dead72d3d6894ae911886b52769"
	},
	{
		"id": "91ae82cfd89d",
		"ts": "2026-12-08T00:19:17.255Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 22,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.56,
		"flags": [
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 2659190.53,
		"hash": "91ae82cfd89d555fdbc99986c3072bd72670fb0bc99ac5bee568bc9de682827d"
	},
	{
		"id": "1d2be2432f11",
		"ts": "2026-12-08T00:19:17.498Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 724668.68,
		"hash": "1d2be2432f110ac28d4458b5d5cadc2307087782c34420571fb4ad52fa7c6506"
	},
	{
		"id": "63b471df26fa",
		"ts": "2026-12-08T00:19:17.754Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 39883867.54,
		"hash": "63b471df26faca0c2bacf0d11ec48ff91ab7aecc5d186e28f70100c6ae452893"
	},
	{
		"id": "563c3d6b28f5",
		"ts": "2026-12-08T00:19:18.044Z",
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
		"liquidityUsd": 6301391.9,
		"hash": "563c3d6b28f55f087035fd69c2a5f5139e3c424cc6c4ea9580c8a69ba0a62ef0"
	},
	{
		"id": "0b94cb45ae87",
		"ts": "2026-12-08T00:19:18.268Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 641444.78,
		"hash": "0b94cb45ae87aa4c6b72e02a3573017d520dbca7bee776c1f12b24acc7103254"
	},
	{
		"id": "51e70a7d3f11",
		"ts": "2026-12-08T00:19:18.632Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2684773.58,
		"hash": "51e70a7d3f11e6826e47e882618ec9159a5b1693a465f245abef30592478e0da"
	},
	{
		"id": "2267f69f3eee",
		"ts": "2026-12-08T00:19:18.925Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 672967.39,
		"hash": "2267f69f3eee0561082f05422d4790771c10c4a75273989fe06d0abe047f2628"
	},
	{
		"id": "29316297b115",
		"ts": "2026-12-08T00:19:19.150Z",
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
		"liquidityUsd": 1034955.47,
		"hash": "29316297b1159c8f4a0815edea0bcd6a29f3871c812567d2e8319d1072759bc3"
	},
	{
		"id": "2df8a11fd82a",
		"ts": "2026-12-08T00:19:19.408Z",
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
		"liquidityUsd": 650668.31,
		"hash": "2df8a11fd82aa6633cd39fd3e20a06f7655f030def35bbaf10768d8fedf7a03e"
	},
	{
		"id": "c5d4de9d0829",
		"ts": "2026-12-08T00:19:19.699Z",
		"symbol": "OVPP",
		"token": "0x8C0d3ADCF8Ce094E1aE437557Ec90A6374dC9BDD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 142594.5,
		"hash": "c5d4de9d0829d1aad4fe6a61de157022e8eabd62da8710ebc40b2a10408e1816"
	},
	{
		"id": "e1f72b1faab1",
		"ts": "2026-12-08T00:19:19.941Z",
		"symbol": "ANTc",
		"token": "0xb20000000000000000000016e38FD364d271Ba28",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 665713.18,
		"hash": "e1f72b1faab157b09bbc82288aca53b65b03538db71dc7d8533e3b2c84914fac"
	},
	{
		"id": "3fb454cd423b",
		"ts": "2026-12-07T10:56:08.841Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 73464165.39,
		"hash": "3fb454cd423bbed8065d31e68c8b3bd1f59c3bbb1825e7ba27266d722cb65cf2"
	},
	{
		"id": "37378d3209f3",
		"ts": "2026-12-07T10:56:09.134Z",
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
		"liquidityUsd": 19222688.53,
		"hash": "37378d3209f3c11d9859c47d26e2852ddd9ffbacf6a348088beb1ab56c7c97fb"
	},
	{
		"id": "8d558ab5d6e9",
		"ts": "2026-12-07T10:56:09.412Z",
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
		"liquidityUsd": 300039.75,
		"hash": "8d558ab5d6e932e2a3115d531ed6af9148c7beed30840e4aefe33caa09aabb67"
	},
	{
		"id": "c87fd9686a09",
		"ts": "2026-12-07T10:56:09.681Z",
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
		"liquidityUsd": 2400422.76,
		"hash": "c87fd9686a0999feaefff27284cbae4c7acb7565ecfc777a07b923d5b7fae3eb"
	},
	{
		"id": "238e46f44b24",
		"ts": "2026-12-07T10:56:09.983Z",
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
		"liquidityUsd": 245698.59,
		"hash": "238e46f44b24c3db84c3937b0bae034f6c55ec26c7f40be495e89d62e056a89a"
	},
	{
		"id": "8633b2e89da4",
		"ts": "2026-12-07T10:56:10.257Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 713849.07,
		"hash": "8633b2e89da45ef4da19eb2dfcfc976bdba3ff4930c657fbfe1b6927328c0a90"
	},
	{
		"id": "e25010949558",
		"ts": "2026-12-07T10:56:10.527Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 85424.06,
		"hash": "e250109495586671e483b80243b1f9770ece22a9c31010650ce339a00e1c3633"
	},
	{
		"id": "08d134cb2d22",
		"ts": "2026-12-07T10:56:10.814Z",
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
		"liquidityUsd": 1118185.44,
		"hash": "08d134cb2d22a819fcee573f71c43459484acfea8118ced226b4be690c257b56"
	},
	{
		"id": "277cd47934ac",
		"ts": "2026-12-07T10:56:11.098Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 687590.22,
		"hash": "277cd47934ac62bfa2d73dcc51744606962dca4501b8bf145b99dc436a5febe2"
	}
]
