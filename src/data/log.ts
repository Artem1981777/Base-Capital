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
	"updatedAt": "2026-12-18T22:37:01.427Z",
	"tokensScored": 24555,
	"verdictsIssued": 24555,
	"safe": 20816,
	"risky": 1717,
	"likelyRug": 2022,
	"ticks": 1373
}

export const verdicts: AgentVerdict[] = [
	{
		"id": "8f999e738414",
		"ts": "2026-12-18T22:36:56.062Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 69755373.53,
		"hash": "8f999e738414f4a38f57cc6f2556297691d145ff6fa15b0c09b62bb0030283c9"
	},
	{
		"id": "a193593af24c",
		"ts": "2026-12-18T22:36:56.735Z",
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
		"liquidityUsd": 22313272.92,
		"hash": "a193593af24c915a9fa84dfb2a54a5074cc4fc00788b02f75722a571779d496c"
	},
	{
		"id": "e4b86a944887",
		"ts": "2026-12-18T22:36:56.982Z",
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
		"liquidityUsd": 287458.2,
		"hash": "e4b86a944887cd99492b3d1d0d9d2db3eb84793010d0e6346786b2965a1022ab"
	},
	{
		"id": "4c19440b6d7f",
		"ts": "2026-12-18T22:36:57.231Z",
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
		"liquidityUsd": 2423763.43,
		"hash": "4c19440b6d7fcb38f0bc4241ed1f4a591d5e84e6fa3ec4ce7a2b5e70adde0563"
	},
	{
		"id": "f87ceeafd71d",
		"ts": "2026-12-18T22:36:57.476Z",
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
		"liquidityUsd": 326276.97,
		"hash": "f87ceeafd71d9774ae1d4912ccaf1c1921c13e8d20fa45d35d9c485214ab3489"
	},
	{
		"id": "43cebc2d6c08",
		"ts": "2026-12-18T22:36:57.727Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 676526.24,
		"hash": "43cebc2d6c088a5bffa8099f72758ded417795fa4aaf1fe758b0745f69279585"
	},
	{
		"id": "a03a06a91bc9",
		"ts": "2026-12-18T22:36:57.969Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4425894.82,
		"hash": "a03a06a91bc9328176ce16e2d3e62cc4a594b32b68b744e00187b8135e3ef6be"
	},
	{
		"id": "4a888c844150",
		"ts": "2026-12-18T22:36:58.227Z",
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
		"liquidityUsd": 2109146.74,
		"hash": "4a888c844150e37ee9c560f00a3a131a45265f5cf3a4fc3e60802318f5172527"
	},
	{
		"id": "864dabdc9ff8",
		"ts": "2026-12-18T22:36:58.474Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 947767.57,
		"hash": "864dabdc9ff838b2ef804959af77e4603d67675aed9340870fc2c37a6946386d"
	},
	{
		"id": "e77cc2f55414",
		"ts": "2026-12-18T22:36:58.720Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 18,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.64,
		"flags": [
			"extreme_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 4426067.93,
		"hash": "e77cc2f55414f1e168866e7e1adda76ae07996cfd2c1141b9e422e59d9defbcb"
	},
	{
		"id": "9fd576846442",
		"ts": "2026-12-18T22:36:58.948Z",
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
		"liquidityUsd": 6965999.37,
		"hash": "9fd576846442c3691f5c1ad54739912d65c41a3ae1f1029397c1ec8686377d2d"
	},
	{
		"id": "b83d8351ff62",
		"ts": "2026-12-18T22:36:59.178Z",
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
		"liquidityUsd": 1275149.99,
		"hash": "b83d8351ff62be0489c66b0a66e0f30fb6df21dc67630b2fde4eb17d8e34d900"
	},
	{
		"id": "da863944ba7b",
		"ts": "2026-12-18T22:36:59.403Z",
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
		"liquidityUsd": 165409.99,
		"hash": "da863944ba7bc8f578a0793ef6cdbb5ebceeff538eb8abb18296f440a15d9acc"
	},
	{
		"id": "44c7e7d1f124",
		"ts": "2026-12-18T22:36:59.633Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 659728.73,
		"hash": "44c7e7d1f1245b5e8d8b6e48cabfb152bb7f4f21a6dc24c3ee7f7a3f61ab5274"
	},
	{
		"id": "681f7eb828d9",
		"ts": "2026-12-18T22:36:59.864Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 764976.79,
		"hash": "681f7eb828d9e10cf4760af9d3e3377fe3f84de6a25bc2c6786240a68b5d3ae3"
	},
	{
		"id": "fdbab38fb308",
		"ts": "2026-12-18T22:37:00.095Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 80,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.6,
		"flags": [
			"medium_liquidity",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 48551.89,
		"hash": "fdbab38fb3087bc285eff28883d8620fdf069e4abeae38016fa5e8e344a5e9aa"
	},
	{
		"id": "89fd9630bc44",
		"ts": "2026-12-18T22:37:00.343Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 585810.98,
		"hash": "89fd9630bc44ed52046920c7b1fd969b22807bade65ecb2ad85dc0289f6a2043"
	},
	{
		"id": "fffae9459090",
		"ts": "2026-12-18T22:37:00.881Z",
		"symbol": "ANTc",
		"token": "0xb20000000000000000000016e38FD364d271Ba28",
		"score": 12,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.76,
		"flags": [
			"volume_liquidity_anomaly",
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 848107.27,
		"hash": "fffae9459090f3932289d97a393cb94bd9f781bebea28cb1c722b20dfd23d764"
	},
	{
		"id": "e6af03d519fa",
		"ts": "2026-12-18T22:37:01.161Z",
		"symbol": "HYPE",
		"token": "0x15D0e0c55a3E7eE67152aD7E89acf164253Ff68d",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"mintable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 313998.69,
		"hash": "e6af03d519faf2c935f64cf662c932ef384b2cfa87cd574cbf04e3bea9c54ea7"
	},
	{
		"id": "f9619f73e6b1",
		"ts": "2026-12-18T22:37:01.427Z",
		"symbol": "GEN",
		"token": "0xDcDd3A0425770Fea7f4D90FD8810e08FDe6b2CA9",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_can_change_balance",
			"mintable",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 872494.03,
		"hash": "f9619f73e6b1529904d2fbdb4fa7623d57dab9a7b257e829bb1dfd4cd3980563"
	},
	{
		"id": "de7d828476c1",
		"ts": "2026-12-18T18:36:37.114Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 69588559.95,
		"hash": "de7d828476c1833588b0a146877f73b28f785cf12c2b26e0492a3b99352d9f69"
	},
	{
		"id": "7a5683068af8",
		"ts": "2026-12-18T18:36:37.549Z",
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
		"liquidityUsd": 22463326.83,
		"hash": "7a5683068af8f8bbdfb49b8f4b0563ba13887bd19efdd841aa7b183f78f46ad9"
	},
	{
		"id": "3a5c5fd5f56d",
		"ts": "2026-12-18T18:36:37.804Z",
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
		"liquidityUsd": 285616.95,
		"hash": "3a5c5fd5f56d790f21e2cf35cb5248309938002a3e3964ae437262106e067db2"
	},
	{
		"id": "c80d811a4a8d",
		"ts": "2026-12-18T18:36:38.222Z",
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
		"liquidityUsd": 2404281.68,
		"hash": "c80d811a4a8d566ab09c361d5f70b9861f288d69c6f5286eaa371d986b11de5d"
	},
	{
		"id": "7da0e18d1bdf",
		"ts": "2026-12-18T18:36:38.455Z",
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
		"liquidityUsd": 273183.85,
		"hash": "7da0e18d1bdf249a67acc40efb1b3782292868a49bc975b46b0f1d0cba0601ba"
	},
	{
		"id": "8c7270d73e5b",
		"ts": "2026-12-18T18:36:38.688Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 678392.49,
		"hash": "8c7270d73e5bf128e92f9250b3f1aa371a2ba13e3e7a1b7cf173cee5b215583c"
	},
	{
		"id": "88fd407cead4",
		"ts": "2026-12-18T18:36:38.915Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4545764.74,
		"hash": "88fd407cead4018d8a97dc403468b22f72a12bdce76fcffde8743a3e121ba4ee"
	},
	{
		"id": "cda62aa6efd0",
		"ts": "2026-12-18T18:36:39.164Z",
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
		"liquidityUsd": 2099585.75,
		"hash": "cda62aa6efd04381d48155b43587942affcfca8a1702226a2eb04ed69b7a8828"
	},
	{
		"id": "50a249794dac",
		"ts": "2026-12-18T18:36:39.410Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 955928.54,
		"hash": "50a249794dac823643da6a336109d9f6cfa44d217d2378334fe6be5eb9bca8da"
	},
	{
		"id": "c5501119fb0e",
		"ts": "2026-12-18T18:36:39.642Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 18,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.64,
		"flags": [
			"extreme_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 4544876.99,
		"hash": "c5501119fb0e67f69406e12d3a20c28770791b466a4f4c85b2e902c2f9b648c5"
	},
	{
		"id": "32de2eb2511c",
		"ts": "2026-12-18T18:36:39.853Z",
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
		"liquidityUsd": 6843369.27,
		"hash": "32de2eb2511c1b69f918c8dfe0687dc53ef700a8213e5a51532c3e27ee6a9b75"
	},
	{
		"id": "8dbf18144201",
		"ts": "2026-12-18T18:36:40.069Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 593245.58,
		"hash": "8dbf18144201301978ab8dfe2ca97398bba932b323a036b78a508ed9b51d6fe1"
	},
	{
		"id": "3c254b6a1195",
		"ts": "2026-12-18T18:36:40.295Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 80,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.6,
		"flags": [
			"medium_liquidity",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 44125.94,
		"hash": "3c254b6a1195b9952eb1906bc0cd915f7082cc2ff1f09ebd4e9f20b61299ec73"
	},
	{
		"id": "70363fe11649",
		"ts": "2026-12-18T18:36:40.514Z",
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
		"liquidityUsd": 1195341.49,
		"hash": "70363fe116495f1dc91cb4e1ee98523da372a5d2dabfcc533bd23771c6ccb9d3"
	},
	{
		"id": "3113aff8f0ad",
		"ts": "2026-12-18T18:36:40.726Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 659067.16,
		"hash": "3113aff8f0ad3a46175b6cf4d9c70b995d1bc0dff47d6734ba556f9696ae2e96"
	},
	{
		"id": "e21d711f1d0a",
		"ts": "2026-12-18T18:36:40.939Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 759959.39,
		"hash": "e21d711f1d0a8478b9eddf07fc3176e9a41d3fcb7ed0cc1a7ab49589ef559147"
	},
	{
		"id": "660e3911267e",
		"ts": "2026-12-18T18:36:41.173Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4434671.04,
		"hash": "660e3911267e2961f4cbe8b831635c595d83b9fdbbec73bc293d45dca2e7562c"
	},
	{
		"id": "4060be65abcc",
		"ts": "2026-12-18T18:36:41.440Z",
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
		"liquidityUsd": 249595.97,
		"hash": "4060be65abcce7f0afcf30fc25711a705ce039f6a99fe30b6165daa008a393ba"
	},
	{
		"id": "d9d50ff83098",
		"ts": "2026-12-18T18:36:41.661Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 637982.84,
		"hash": "d9d50ff83098b2c09e1e7b90a4f8ec5b7733307fd8450b0d17becbac11d91695"
	},
	{
		"id": "af468ddb8b0e",
		"ts": "2026-12-18T13:36:22.329Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 67579704.71,
		"hash": "af468ddb8b0e4ae6993c40e0824812566d4d86058f9c9a8318a927c94e4fadd6"
	},
	{
		"id": "dc73b053d3ed",
		"ts": "2026-12-18T13:36:22.593Z",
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
		"liquidityUsd": 21704109.12,
		"hash": "dc73b053d3ed77182694d9405f41d91012cdfc53675a2f51181347c7d2470119"
	},
	{
		"id": "8a4a839c4c8e",
		"ts": "2026-12-18T13:36:24.108Z",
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
		"liquidityUsd": 272901.05,
		"hash": "8a4a839c4c8e401583be15e36ef9c38338bb2ed4da6906f7254362ef704b0e34"
	},
	{
		"id": "4548c78bbc58",
		"ts": "2026-12-18T13:36:24.363Z",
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
		"liquidityUsd": 2362362.73,
		"hash": "4548c78bbc5884fac7fc45fb1e6cc29fd2ee0a15e98b5ef073da270c9a2380fd"
	},
	{
		"id": "8f71800d0872",
		"ts": "2026-12-18T13:36:24.610Z",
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
		"liquidityUsd": 257319.6,
		"hash": "8f71800d0872aa13dceac8d3970cb7c7279759e6186d89ea4c477ba2429559ac"
	},
	{
		"id": "51645bcd8dff",
		"ts": "2026-12-18T13:36:24.863Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 648688.75,
		"hash": "51645bcd8dff72af47d8a6d8bfdeb2463f65b92338e6b487c8010cdd5ba5c853"
	},
	{
		"id": "ac683a66bd89",
		"ts": "2026-12-18T13:36:25.108Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4355568.07,
		"hash": "ac683a66bd8946ca76d7c73ff78c834e5761f23e5b9627c78f8feda6bf2ca3ad"
	},
	{
		"id": "7bc7f608c5a1",
		"ts": "2026-12-18T13:36:25.356Z",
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
		"liquidityUsd": 1991435.57,
		"hash": "7bc7f608c5a16fde15af7daaecb7a27d735417c562776c2d9f403babb743bc0d"
	},
	{
		"id": "8f519afca62f",
		"ts": "2026-12-18T13:36:25.612Z",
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
		"liquidityUsd": 6540047.41,
		"hash": "8f519afca62f685d68349cb2e85c85ee485a56088986f3decdaa60b86e3454d5"
	},
	{
		"id": "65bc0a18f0cd",
		"ts": "2026-12-18T13:36:25.862Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 18,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.64,
		"flags": [
			"extreme_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 4357932.94,
		"hash": "65bc0a18f0cd99360fe4f7b2183894b41da9d2382b4ed3308f78b34e0822264a"
	},
	{
		"id": "cb2d19532905",
		"ts": "2026-12-18T13:36:26.094Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 909105.78,
		"hash": "cb2d195329056e9af15d65ae88985a09108d92e3d41dea6fa686f0f80ec46d48"
	},
	{
		"id": "21f4d4ffefb4",
		"ts": "2026-12-18T13:36:26.334Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 587227.63,
		"hash": "21f4d4ffefb466d3434fbe30611e198f008105dab01d0025bad6e1d21caad008"
	},
	{
		"id": "9f2574fcfa86",
		"ts": "2026-12-18T13:36:26.570Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 716087.69,
		"hash": "9f2574fcfa8647024127925933a0a8464181de7bebc93e2d9066bdb1f34f2ddd"
	},
	{
		"id": "e3ed91327144",
		"ts": "2026-12-18T13:36:26.804Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 80,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.6,
		"flags": [
			"medium_liquidity",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 35459.61,
		"hash": "e3ed913271448815d3092fccf5dd4002f33c96b0ab4d8f909491af23592d0e6a"
	},
	{
		"id": "159d0326d697",
		"ts": "2026-12-18T13:36:27.038Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 620798.18,
		"hash": "159d0326d6973d39affbad9461122a0cd56a2fb623288c66ae92cc9b2626c7b7"
	},
	{
		"id": "5cf6e4566d14",
		"ts": "2026-12-18T13:36:27.274Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3105977.67,
		"hash": "5cf6e4566d148006be018706b70327c2f8286aac6664dc4a0d055e5df813666a"
	},
	{
		"id": "eea4040d63f7",
		"ts": "2026-12-18T13:36:27.513Z",
		"symbol": "AXIS",
		"token": "0x5bE75e3b0aFf5D1A042A5363Ae36AcB1d6d755ea",
		"score": 26,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.48,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced",
			"sim_honeypot"
		],
		"liquidityUsd": 2383625.24,
		"hash": "eea4040d63f7f93c37204f129988861528a7a52dd622a6c213a97314b9bbdf34"
	},
	{
		"id": "7fa2bf0d5dc5",
		"ts": "2026-12-18T13:36:27.742Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 638126.49,
		"hash": "7fa2bf0d5dc5938c9be99fd03ab60797adc5e96c3fb399ab0c395c18e17ce3a8"
	},
	{
		"id": "bb5af9c36af1",
		"ts": "2026-12-18T06:10:45.017Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 69202382,
		"hash": "bb5af9c36af123f3bbaed458d3036408848bf82eb180e89ceec3f69950fe88d4"
	},
	{
		"id": "38de50f0068d",
		"ts": "2026-12-18T06:10:45.420Z",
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
		"liquidityUsd": 21989959.04,
		"hash": "38de50f0068d5d63b3c2ba0a32d598a2761dcbabcc98e331cf959523ccb937ae"
	},
	{
		"id": "3541ee120b62",
		"ts": "2026-12-18T06:10:45.654Z",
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
		"liquidityUsd": 276406.55,
		"hash": "3541ee120b6232f4e0f63b80e48a8c8517e70287867336c33cd6f3c5e498920c"
	},
	{
		"id": "51bf6ca8b8d3",
		"ts": "2026-12-18T06:10:45.903Z",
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
		"liquidityUsd": 2379185.8,
		"hash": "51bf6ca8b8d3826726253ac4c08c231f4c75a6df8ba6d4e99b268e7886268dab"
	},
	{
		"id": "72e0c59e7c95",
		"ts": "2026-12-18T06:10:46.227Z",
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
		"liquidityUsd": 257081.98,
		"hash": "72e0c59e7c952fd15425537cf47ff769b8b1a6503fd0a7be3ff6d613a775cea0"
	},
	{
		"id": "2f2cb2406afc",
		"ts": "2026-12-18T06:10:46.492Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 646331.15,
		"hash": "2f2cb2406afccb1de4ce2f8faf9fd891992bf86eda6fa166f42aaf8f6b48801b"
	},
	{
		"id": "e166d7625288",
		"ts": "2026-12-18T06:10:46.761Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4490818.17,
		"hash": "e166d762528893bd9e9fa841877b6e83a23fe0c86b8b35af96d228ea7ebfa625"
	},
	{
		"id": "8bb49419df7f",
		"ts": "2026-12-18T06:10:46.996Z",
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
		"liquidityUsd": 1986849.74,
		"hash": "8bb49419df7ffa6f4ccf8f9435d36875d1d727923c81d84a9c731290ebc377f8"
	},
	{
		"id": "7ffe1730d0ff",
		"ts": "2026-12-18T06:10:47.237Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 18,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.64,
		"flags": [
			"extreme_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 4490818.17,
		"hash": "7ffe1730d0ff69efbe31e6fb2fc165bf7d4751d4dee9d263f20a0821562da1ce"
	},
	{
		"id": "57bf938362f5",
		"ts": "2026-12-18T06:10:47.646Z",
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
		"liquidityUsd": 6516938.48,
		"hash": "57bf938362f5837ee2a2cd6e93cbee2f44af1a6e870303103464b43ce3f2207f"
	},
	{
		"id": "dc1dcdcc8d2e",
		"ts": "2026-12-18T06:10:47.892Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 716636.36,
		"hash": "dc1dcdcc8d2e029330a8fe7dc9316f839280a886770c3a5216ffdde2d5c53561"
	},
	{
		"id": "082b46b25ab2",
		"ts": "2026-12-18T06:10:48.153Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 592532.25,
		"hash": "082b46b25ab289d2a7597021c61d0cbb0140a0494fd4731973e7d4f3ce8a1684"
	},
	{
		"id": "6360f898986e",
		"ts": "2026-12-18T06:10:48.381Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 630021.86,
		"hash": "6360f898986e05beacc25b6e8849edfbc3bf20eef3de2e9263803db395467e83"
	},
	{
		"id": "3e0625500833",
		"ts": "2026-12-18T06:10:48.600Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 830030.44,
		"hash": "3e062550083325a64ec52cddc7c06804b79b3e1a58b372908a5dc1e7825fad50"
	},
	{
		"id": "38cb436ea97c",
		"ts": "2026-12-18T06:10:48.827Z",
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
		"liquidityUsd": 237656.7,
		"hash": "38cb436ea97cada7cd69878370fc753c7ddf66214dc608d2a156e9cdafdb6a51"
	},
	{
		"id": "b1f849f23e1c",
		"ts": "2026-12-18T06:10:49.120Z",
		"symbol": "cbXRP",
		"token": "0xcb585250f852C6c6bf90434AB21A00f02833a4af",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 4783497.76,
		"hash": "b1f849f23e1c238744c731033a4e3ca2879379cd594241feda8109231fef9f1a"
	},
	{
		"id": "3327b702254a",
		"ts": "2026-12-18T06:10:49.345Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4446582.39,
		"hash": "3327b702254a1049aecfd4af624959e86f175c6468f2cb089a82c2508ff6b420"
	},
	{
		"id": "d213e818a51e",
		"ts": "2026-12-18T06:10:49.549Z",
		"symbol": "GEN",
		"token": "0xDcDd3A0425770Fea7f4D90FD8810e08FDe6b2CA9",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 878873.15,
		"hash": "d213e818a51e6817681b0921fcb3fa64df59a94d836942f254cd0ea73d3db9cd"
	},
	{
		"id": "b58311f3a733",
		"ts": "2026-12-18T06:10:49.832Z",
		"symbol": "SETZ",
		"token": "0x020EaeEe24BcaD37cB9a01aa1f8c591c47341bA3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 83939.27,
		"hash": "b58311f3a7331a1b8a8c7dcf0f93f4a3c7aad088f82019e3ea9e7ff3718e0308"
	},
	{
		"id": "222b439e171e",
		"ts": "2026-12-18T00:09:41.526Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 69668285.29,
		"hash": "222b439e171ea62d16a4bc51da49304d1ca5e10178048a8e582b196cf8d04cd0"
	},
	{
		"id": "71490a41543b",
		"ts": "2026-12-18T00:09:41.794Z",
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
		"liquidityUsd": 22127932.16,
		"hash": "71490a41543b5d0d3bbbc5a1416787d287f33935e213af95f3f257349b5f2caf"
	},
	{
		"id": "1976cbd53966",
		"ts": "2026-12-18T00:09:42.057Z",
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
		"liquidityUsd": 294884.09,
		"hash": "1976cbd539664b7bb3da10ed57ce1ecdc0fc8850e7dea702e794841e1c2e0017"
	},
	{
		"id": "69514a8b5422",
		"ts": "2026-12-18T00:09:42.320Z",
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
		"liquidityUsd": 2380206.21,
		"hash": "69514a8b54220f7e3b3b711fc41ed57ba532aad231d623cd63b3b4fcde1b764f"
	},
	{
		"id": "dfc29c0c841d",
		"ts": "2026-12-18T00:09:42.587Z",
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
		"liquidityUsd": 289423.39,
		"hash": "dfc29c0c841d90bd0c78925c54a1b7737a5009100698c75f208c897eed6256e5"
	},
	{
		"id": "085b188d24a8",
		"ts": "2026-12-18T00:09:42.828Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 666442.87,
		"hash": "085b188d24a8b47d90f21002e964db608fc93aeae59055f3a75741381ed9676d"
	},
	{
		"id": "792a752e040f",
		"ts": "2026-12-18T00:09:43.083Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4460692.15,
		"hash": "792a752e040f686e7407c10a588d4b0e587003330e6656d30782c1ab95204e85"
	},
	{
		"id": "45ed470bac30",
		"ts": "2026-12-18T00:09:43.327Z",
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
		"liquidityUsd": 1962319.03,
		"hash": "45ed470bac30f04f2a85fa3c7cb3c87dfc63257e03f2f913ef119b1041f70361"
	},
	{
		"id": "f545f2dc7025",
		"ts": "2026-12-18T00:09:43.585Z",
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
		"liquidityUsd": 6541557.76,
		"hash": "f545f2dc7025909a75ed1c73e22efacba85d0e470b25c647d395606cd798da3a"
	},
	{
		"id": "9efa18c643f7",
		"ts": "2026-12-18T00:09:43.822Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 18,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.64,
		"flags": [
			"extreme_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 4469895.68,
		"hash": "9efa18c643f712ab399395656df1434f9f5d9942c9c69a22c5f08906c938340b"
	},
	{
		"id": "88c75b4efe9a",
		"ts": "2026-12-18T00:09:44.061Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 594975.34,
		"hash": "88c75b4efe9ae751d850f5faeaae3ecfed3bd695f901eb05d094ef2a362f4ced"
	},
	{
		"id": "469840169eea",
		"ts": "2026-12-18T00:09:44.287Z",
		"symbol": "SETZ",
		"token": "0x020EaeEe24BcaD37cB9a01aa1f8c591c47341bA3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 88470.04,
		"hash": "469840169eea4a315dff96915e3b534c4de5512767655d9175aaaf6aecf2abdd"
	},
	{
		"id": "8c234a74e685",
		"ts": "2026-12-18T00:09:44.526Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 722213.79,
		"hash": "8c234a74e6856f72b0c3c8786c35efe9b14badf7834d82c8a658579ab9835c38"
	},
	{
		"id": "7141c48d2bee",
		"ts": "2026-12-18T00:09:44.749Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 639071.59,
		"hash": "7141c48d2bee1ee7c3a83ed646d7d793be0b598b3b3bb96f13eb448c07902e5a"
	},
	{
		"id": "37e63d67f1d4",
		"ts": "2026-12-18T00:09:44.993Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1931622.55,
		"hash": "37e63d67f1d49872b6fc105cb0c12c6d1bdf945a2c1e31054c560adc0aee0e35"
	},
	{
		"id": "8dca41e9dfb2",
		"ts": "2026-12-18T00:09:45.216Z",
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
		"liquidityUsd": 244682.78,
		"hash": "8dca41e9dfb2b67fc7f04166fa53e62009383b82f4ef4f18eb7c19329fe1c5ac"
	},
	{
		"id": "f5cdce91bf35",
		"ts": "2026-12-18T00:09:45.488Z",
		"symbol": "GEN",
		"token": "0xDcDd3A0425770Fea7f4D90FD8810e08FDe6b2CA9",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 905922.88,
		"hash": "f5cdce91bf35d4a53faab14de9e2e7b54ec68aae1822025a391afe5ed564890d"
	},
	{
		"id": "28e05153a62e",
		"ts": "2026-12-18T00:09:45.711Z",
		"symbol": "cbXRP",
		"token": "0xcb585250f852C6c6bf90434AB21A00f02833a4af",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 4795579.77,
		"hash": "28e05153a62eafe99cef489f3f2f1316dab5b98aefb479c2c24108d41ee1b2d2"
	},
	{
		"id": "33794f88edb8",
		"ts": "2026-12-18T00:09:45.953Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 837021.21,
		"hash": "33794f88edb8df357c6a6225391143176a3867dc9b7eb3fb952cd53571c49bae"
	},
	{
		"id": "6d16ab0e8f54",
		"ts": "2026-12-17T20:54:57.702Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71376315.97,
		"hash": "6d16ab0e8f542b41dd8318f30fb1923c0e9bd5c9596593e063cd27d0775b9e72"
	},
	{
		"id": "3e191070ae85",
		"ts": "2026-12-17T20:54:58.157Z",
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
		"liquidityUsd": 22674220.27,
		"hash": "3e191070ae8514537786e914e80904baac321c31429f0832242212751cec7fd8"
	},
	{
		"id": "b20a9cd0daf5",
		"ts": "2026-12-17T20:54:58.470Z",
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
		"liquidityUsd": 261990.85,
		"hash": "b20a9cd0daf53509e300d1d4142d101b9668b108bcc8541f6eed5dc1a30d41fc"
	},
	{
		"id": "d753480a9280",
		"ts": "2026-12-17T20:54:58.684Z",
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
		"liquidityUsd": 2405482.28,
		"hash": "d753480a9280baaca84255d2f354ee02ba8db58e547f666cb02d27e8c24de3be"
	},
	{
		"id": "3ca68cccc64a",
		"ts": "2026-12-17T20:54:58.896Z",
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
		"liquidityUsd": 296455.27,
		"hash": "3ca68cccc64aa2c97a07e462a07c422e1a0246e58965e56fe575021172eb55ab"
	},
	{
		"id": "66f849944402",
		"ts": "2026-12-17T20:54:59.128Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 674810.24,
		"hash": "66f849944402cea1e1ec92337ff215dee70339085e60e7daaccadaa4cefc5d58"
	},
	{
		"id": "95e31de4c01a",
		"ts": "2026-12-17T20:54:59.341Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4573428.49,
		"hash": "95e31de4c01a646a77057a5cdc5a904e21e62b3890337a4e2ccef615d0132ee1"
	},
	{
		"id": "fa0e46819b20",
		"ts": "2026-12-17T20:54:59.652Z",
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
		"liquidityUsd": 2004909.35,
		"hash": "fa0e46819b20e7fa5a55608b0b95cb3b8bdc3d1ba9529cb0c789b4dbd6eb09e8"
	},
	{
		"id": "e401fc90db29",
		"ts": "2026-12-17T20:54:59.849Z",
		"symbol": "SETZ",
		"token": "0x020EaeEe24BcaD37cB9a01aa1f8c591c47341bA3",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"pausable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 105452.7,
		"hash": "e401fc90db291722b72f6a8a0524e664333d3e5dc47079724fcd8a38cf809317"
	},
	{
		"id": "e843b0eea8c1",
		"ts": "2026-12-17T20:55:00.117Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 749808.07,
		"hash": "e843b0eea8c15631f5b58f1209f764fa51419fd2c46c55ba27e67aa86408c032"
	},
	{
		"id": "0b3a9a1c425f",
		"ts": "2026-12-17T20:55:00.429Z",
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
		"liquidityUsd": 6637285.6,
		"hash": "0b3a9a1c425f1cd063ec522dd9ff5f61bc5e6162bbb585168b473f8b7e10b65e"
	},
	{
		"id": "5d4131803acd",
		"ts": "2026-12-17T20:55:00.638Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 18,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.64,
		"flags": [
			"extreme_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 4579477.01,
		"hash": "5d4131803acd58fc1f1803b2044b27676c4b114978d0b0b98eeedd774943fd69"
	},
	{
		"id": "1fc1dcee7c79",
		"ts": "2026-12-17T20:55:00.843Z",
		"symbol": "GEN",
		"token": "0xDcDd3A0425770Fea7f4D90FD8810e08FDe6b2CA9",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_can_change_balance",
			"mintable",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 849823.31,
		"hash": "1fc1dcee7c799a19c0d7d7da9462c21c8566f3b3e9ed62c61f55f059bf833a74"
	},
	{
		"id": "b95a05bd07e3",
		"ts": "2026-12-17T20:55:01.045Z",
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
		"liquidityUsd": 656189.03,
		"hash": "b95a05bd07e3147a13b31c7e35aa845936f62e349717a0a6ec639fe26f92a912"
	},
	{
		"id": "b3749ab832e1",
		"ts": "2026-12-17T20:55:01.256Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 4244311.65,
		"hash": "b3749ab832e12707edc8ee98cf285549d74a461ee72359418857eac694fe7998"
	},
	{
		"id": "a328cadfede0",
		"ts": "2026-12-17T20:55:01.627Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 604965.57,
		"hash": "a328cadfede08e380e98e733b8c0294cbadbbdc18162507dcf77d131659a0ffb"
	},
	{
		"id": "f50ca196708e",
		"ts": "2026-12-17T20:55:01.828Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 854215.57,
		"hash": "f50ca196708ec10d95c5023186da9870a642c903ba7d69fa63befb3a23021cdf"
	},
	{
		"id": "df5fb4cdea8c",
		"ts": "2026-12-17T20:55:02.039Z",
		"symbol": "LFI",
		"token": "0x3722264aB15a1dfCe5a5af89e6547F7949A8ABA3",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"pausable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 248133.85,
		"hash": "df5fb4cdea8cf55f24f578d5729a8f3858bcb9f5a69242db703d7f2fd6aefe85"
	},
	{
		"id": "ed01c5ee3307",
		"ts": "2026-12-17T20:55:02.246Z",
		"symbol": "aeon",
		"token": "0xBf8E8f0e8866a7052F948C16508644347c57aba3",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"mintable",
			"pausable",
			"owner_not_renounced"
		],
		"liquidityUsd": 477170.48,
		"hash": "ed01c5ee3307e03f241b8a9b300d7ec1d7346175fdfd32d24cf10c2014dd2ca7"
	},
	{
		"id": "a04a39f4425a",
		"ts": "2026-12-17T16:14:52.056Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 70392557.64,
		"hash": "a04a39f4425a95a0241fe6571acb3d5ffbaa8a4f657e45ef28615128721a6679"
	},
	{
		"id": "0a5fdc29319a",
		"ts": "2026-12-17T16:14:52.356Z",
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
		"liquidityUsd": 22388086.73,
		"hash": "0a5fdc29319a2a99449b28d42b42672d93cc50c08ac2de58f807849d2a17f6dc"
	},
	{
		"id": "ae01e9aaafbe",
		"ts": "2026-12-17T16:14:52.609Z",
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
		"liquidityUsd": 260305.36,
		"hash": "ae01e9aaafbec97229383455101dd616520e0e7c33a55740bddc60ee71590ca8"
	},
	{
		"id": "32234f3ca165",
		"ts": "2026-12-17T16:14:52.847Z",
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
		"liquidityUsd": 2322164.62,
		"hash": "32234f3ca16575f4965252b0aa9acf59431525a1b1d6a3d71da99b18bdbbe108"
	},
	{
		"id": "be014bf17a15",
		"ts": "2026-12-17T16:14:53.095Z",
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
		"liquidityUsd": 290334.04,
		"hash": "be014bf17a1541bd09e3d1494a1c2fca5ab1b5c93581fd61f8be71bb1231f692"
	},
	{
		"id": "133dab6210c2",
		"ts": "2026-12-17T16:14:53.352Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 661999.14,
		"hash": "133dab6210c2e6614f6860adecb24ea09a1c06f264888263d1654bf0ed58a6a1"
	},
	{
		"id": "eb661b9158db",
		"ts": "2026-12-17T16:14:53.599Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4430399.35,
		"hash": "eb661b9158db65c615ee4ea3bdef5569837fecbd39982fbc9230d072eee85468"
	},
	{
		"id": "aaaf84ca3d9c",
		"ts": "2026-12-17T16:14:53.859Z",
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
		"liquidityUsd": 2016614.81,
		"hash": "aaaf84ca3d9c2a03f8d1470b2afdbc3d7ce8d9c94aa52857950efa25a5b85092"
	},
	{
		"id": "f565fcf6e05b",
		"ts": "2026-12-17T16:14:54.104Z",
		"symbol": "SETZ",
		"token": "0x020EaeEe24BcaD37cB9a01aa1f8c591c47341bA3",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"pausable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 92308.66,
		"hash": "f565fcf6e05b98e0bad74249d5ce6303e4ba948e0ecda8a77302dfbdd58c4073"
	},
	{
		"id": "8b1eb6f5d74d",
		"ts": "2026-12-17T16:14:54.355Z",
		"symbol": "GEN",
		"token": "0xDcDd3A0425770Fea7f4D90FD8810e08FDe6b2CA9",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_can_change_balance",
			"mintable",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 840715.85,
		"hash": "8b1eb6f5d74ded44e9fb475da91aacf734df93e55a195cfbc880774d60a082cd"
	},
	{
		"id": "07922432bbe3",
		"ts": "2026-12-17T16:14:54.583Z",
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
		"liquidityUsd": 4438492.99,
		"hash": "07922432bbe35106cd65d9598b447b473612e9abd32cdc6bda14c961a2891cca"
	},
	{
		"id": "f35547011139",
		"ts": "2026-12-17T16:14:54.813Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 739056.16,
		"hash": "f3554701113981b2d70d3169c45cb05ed5c5ffdc73acf7b2d3796e0a4de04c94"
	},
	{
		"id": "4f6e8fb69bb8",
		"ts": "2026-12-17T16:14:55.037Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 646848.75,
		"hash": "4f6e8fb69bb8c23d0eed8c335b0c8dac96dd9cd55c672c115bd19090b91ec2b5"
	},
	{
		"id": "e81329ba4504",
		"ts": "2026-12-17T16:14:55.265Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 602033.75,
		"hash": "e81329ba4504d563f0b78cc01c8d68a06fde9bfd76abc1b06824cc398e46509a"
	},
	{
		"id": "0b0a8fb19c86",
		"ts": "2026-12-17T16:14:55.495Z",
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
		"liquidityUsd": 6585045.06,
		"hash": "0b0a8fb19c867c94fddee86a67128d4d5b6f61dba037b6540de36fc0c7ee21a4"
	},
	{
		"id": "5be198dc008f",
		"ts": "2026-12-17T16:14:55.725Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3035773.38,
		"hash": "5be198dc008f235af573620ed591da43b6c0b588dbbf9e3dd7d2ec13661503a6"
	},
	{
		"id": "eda994c90ceb",
		"ts": "2026-12-17T16:14:55.952Z",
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
		"liquidityUsd": 1016999.15,
		"hash": "eda994c90cebf8553929e42857c63463bb0969509969b7a50d20f57dc20a94b7"
	},
	{
		"id": "11de66f0f4a9",
		"ts": "2026-12-17T16:14:56.180Z",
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
		"liquidityUsd": 451713.34,
		"hash": "11de66f0f4a90ba1ceb3e530c7a6037ce2088afc4498c755562d3ca37932e992"
	},
	{
		"id": "4b0fa265b4ab",
		"ts": "2026-12-17T16:14:56.402Z",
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
		"liquidityUsd": 823945.11,
		"hash": "4b0fa265b4ab6953e7e5e12752f83b73fd87af511e03694d47ad10db22617241"
	},
	{
		"id": "cd46c29ea7d0",
		"ts": "2026-12-17T16:14:56.626Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2184244.38,
		"hash": "cd46c29ea7d0bb560ca8af69dc3f38f3cf8c50d0f76ea08f7be98f23de61c186"
	},
	{
		"id": "f4da79ea4d47",
		"ts": "2026-12-17T09:29:10.894Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 68615369.76,
		"hash": "f4da79ea4d47f07d0d061804abbc0ccb10a07e8009acbb32429b8866783f675c"
	},
	{
		"id": "d0912739014b",
		"ts": "2026-12-17T09:29:11.128Z",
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
		"liquidityUsd": 21938157.2,
		"hash": "d0912739014bb4f0aca1e2f44244f35e3f3c309070e21b9754c65b3378056c9e"
	},
	{
		"id": "02d8048df54c",
		"ts": "2026-12-17T09:29:11.367Z",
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
		"liquidityUsd": 251584.64,
		"hash": "02d8048df54c5735c38e7f93d137455b300e1cc813df309c049e8feb3743d4ee"
	},
	{
		"id": "5830137bec79",
		"ts": "2026-12-17T09:29:11.579Z",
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
		"liquidityUsd": 2306839.28,
		"hash": "5830137bec79b7099cc9d2ad498e64acc7923754a57716e81e1b33663d1db783"
	},
	{
		"id": "a6f69d1df9d8",
		"ts": "2026-12-17T09:29:11.802Z",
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
		"liquidityUsd": 284113.5,
		"hash": "a6f69d1df9d883882501ff6f1f4ccca72f37fc5439f6de7b04990a3bf8cb58fd"
	},
	{
		"id": "e6adacbd9838",
		"ts": "2026-12-17T09:29:12.026Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 641708.11,
		"hash": "e6adacbd98388bdc060f0ba7830df4de0d759ad5dcdd0139868d626618ab5fe2"
	},
	{
		"id": "3eff1897d25a",
		"ts": "2026-12-17T09:29:12.227Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4238156.4,
		"hash": "3eff1897d25ac7985b818f7ddfa41c40d7f0af48c75118fd3cfc55138a57139e"
	},
	{
		"id": "9ac2e07dfa47",
		"ts": "2026-12-17T09:29:12.452Z",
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
		"liquidityUsd": 1928800.33,
		"hash": "9ac2e07dfa4736d389c570d64917202090ce2d9f5ca7358747944928a73ceb45"
	},
	{
		"id": "3a06f891cd33",
		"ts": "2026-12-17T09:29:12.655Z",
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
		"liquidityUsd": 604102.65,
		"hash": "3a06f891cd33dfa44c36d24c7c42f56e5a93b163d662854a46fbc9621b90ff20"
	},
	{
		"id": "95ba8be56f1a",
		"ts": "2026-12-17T09:29:12.860Z",
		"symbol": "GEN",
		"token": "0xDcDd3A0425770Fea7f4D90FD8810e08FDe6b2CA9",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_can_change_balance",
			"mintable",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 755738.91,
		"hash": "95ba8be56f1a3ecc604005374178aaab896e2176e8aec28c96888da7018c85d5"
	},
	{
		"id": "bc0993b7a38a",
		"ts": "2026-12-17T09:29:13.043Z",
		"symbol": "SETZ",
		"token": "0x020EaeEe24BcaD37cB9a01aa1f8c591c47341bA3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 77082.61,
		"hash": "bc0993b7a38afea62c76ecaead6ac057eace4590a15dd949b4117dff79b72552"
	},
	{
		"id": "901034848f17",
		"ts": "2026-12-17T09:29:13.255Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 709986.89,
		"hash": "901034848f17e49f47e6732bc99985b2a8ef7fc97f872f3bdc878fe38419dac5"
	},
	{
		"id": "06722e67733f",
		"ts": "2026-12-17T09:29:13.536Z",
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
		"liquidityUsd": 4238156.4,
		"hash": "06722e67733f785908c5c59e44e21e41f2d3eca86bd9cfb1d599a93f841f30a2"
	},
	{
		"id": "b511e113e827",
		"ts": "2026-12-17T09:29:13.767Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 637097.39,
		"hash": "b511e113e82716efc62f5b79fb7fcabe7367ca1f78f7d21db4034e22e172bd8c"
	},
	{
		"id": "190a061718fc",
		"ts": "2026-12-17T09:29:13.970Z",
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
		"liquidityUsd": 6426277.8,
		"hash": "190a061718fcb6ff77a37c6f928fdd926e24d3ee56f941d0d11e7b9dadccd967"
	},
	{
		"id": "9f5666f92108",
		"ts": "2026-12-17T09:29:14.181Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 644882.03,
		"hash": "9f5666f921083e9f30885752cc433b57614eded7c2fd436634066075098f81a9"
	},
	{
		"id": "b911694127f9",
		"ts": "2026-12-17T09:29:14.426Z",
		"symbol": "BUNKER",
		"token": "0xCe16Ef461d88256D2D80DFD31F0D9E7a9fD59213",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 96948.97,
		"hash": "b911694127f9009683a908e410418c8b5aa7242058241f146b748198d472d573"
	},
	{
		"id": "c5d9ae05c891",
		"ts": "2026-12-17T09:29:14.631Z",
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
		"liquidityUsd": 1050997.23,
		"hash": "c5d9ae05c891a07c1be1edb0225e24ca40d86e58d67911e78375e98c2ee8a77d"
	},
	{
		"id": "54c6d2e013f0",
		"ts": "2026-12-17T09:29:14.872Z",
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
		"liquidityUsd": 426556.57,
		"hash": "54c6d2e013f0f85a8419ef97d962b9d404e4ad504e669a7e9a1f50ea9cac0c37"
	},
	{
		"id": "ca36adb22265",
		"ts": "2026-12-17T09:29:15.103Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3851648.88,
		"hash": "ca36adb222653adcb98dcebc449e87f0f3189d9a933920624884960fc15a0154"
	},
	{
		"id": "2f5b3f24d7ae",
		"ts": "2026-12-17T02:58:54.001Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 68303283.84,
		"hash": "2f5b3f24d7aec588fe278da7bd6d9f25e173db5918c430331bcfdad6b725c4f6"
	},
	{
		"id": "1b477f35630e",
		"ts": "2026-12-17T02:58:54.231Z",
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
		"liquidityUsd": 21858192.8,
		"hash": "1b477f35630e0dfacc1b5951d3d4f9dfb2b80a1dfbd272ae043db77efc5be831"
	},
	{
		"id": "e72ffc78192a",
		"ts": "2026-12-17T02:58:54.540Z",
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
		"liquidityUsd": 247193.06,
		"hash": "e72ffc78192a6b7e43c7072b083498ae46c93d971744b3430f8eb7f944d6f793"
	},
	{
		"id": "9eb70b0521a7",
		"ts": "2026-12-17T02:58:54.773Z",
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
		"liquidityUsd": 2321136.99,
		"hash": "9eb70b0521a702e713350427d53624723db8c5f44163c3d0724790fe35121388"
	},
	{
		"id": "a8add7b15141",
		"ts": "2026-12-17T02:58:55.004Z",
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
		"liquidityUsd": 399019.55,
		"hash": "a8add7b15141aa183e9797e5e003e2da67c59476c2ecb18b9940dee7efc45071"
	},
	{
		"id": "c149c3b17cc8",
		"ts": "2026-12-17T02:58:55.308Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 627085.96,
		"hash": "c149c3b17cc8321afe90404ef758e80db50a4483df03d65358e7bfe4ebcecaf4"
	},
	{
		"id": "2f577300fb5b",
		"ts": "2026-12-17T02:58:55.596Z",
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
		"liquidityUsd": 724103.68,
		"hash": "2f577300fb5b77273f99b449acca8b1662d0d9f580d5e69d54a06c5f79c65d79"
	},
	{
		"id": "68f2813fb4ca",
		"ts": "2026-12-17T02:58:55.894Z",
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
		"liquidityUsd": 1909636.55,
		"hash": "68f2813fb4caa8d939cbb0b55fd5016c6c1e9b6bbaa145102a85658ed34e9e78"
	},
	{
		"id": "8f87cd6499f2",
		"ts": "2026-12-17T02:58:56.108Z",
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
		"liquidityUsd": 611009.65,
		"hash": "8f87cd6499f29c25a03e40a66651f8754f8b013a4a4ba80dd1f4cdf9710b0537"
	},
	{
		"id": "618ebe292d7f",
		"ts": "2026-12-17T02:58:56.319Z",
		"symbol": "GEN",
		"token": "0xDcDd3A0425770Fea7f4D90FD8810e08FDe6b2CA9",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_can_change_balance",
			"mintable",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 711738.49,
		"hash": "618ebe292d7f584e544c6e14e73afba098ddc09cce057e6191dea72a2c93aafd"
	},
	{
		"id": "efdee44bfa1b",
		"ts": "2026-12-17T02:58:56.549Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 624168.75,
		"hash": "efdee44bfa1b430f339611f155687a5af9fe8fa3640344aa977cf430bf2b2284"
	},
	{
		"id": "087a52971813",
		"ts": "2026-12-17T02:58:56.762Z",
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
		"liquidityUsd": 4127791.66,
		"hash": "087a52971813351e432f42d7ce16a8f7063e349c0628b4fd5c89eba0ca0e2ed4"
	},
	{
		"id": "96b2e5e4a1e0",
		"ts": "2026-12-17T02:58:56.963Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 702337.05,
		"hash": "96b2e5e4a1e03c9c8ea75baabf6c0fdaa45b5f26bb776f61ae7b47ad7598cb95"
	},
	{
		"id": "436609414904",
		"ts": "2026-12-17T02:58:57.167Z",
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
		"liquidityUsd": 6302195.37,
		"hash": "4366094149043941f75ba40575dce520ee7c65cf5549813c37bbb1d896bcd5db"
	},
	{
		"id": "e513dbc6afa1",
		"ts": "2026-12-17T02:58:57.414Z",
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
		"liquidityUsd": 1051216.95,
		"hash": "e513dbc6afa1e87891cc88f8ce3501b7e1437c5a04cf1abd9ffebd4fc90d7f2a"
	},
	{
		"id": "16e1353f1fc3",
		"ts": "2026-12-17T02:58:57.609Z",
		"symbol": "SETZ",
		"token": "0x020EaeEe24BcaD37cB9a01aa1f8c591c47341bA3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 69899.78,
		"hash": "16e1353f1fc3ecd87529972a83963bf73013d83d0fa59391945c6b0c9c069ac3"
	},
	{
		"id": "2a6d3e31be82",
		"ts": "2026-12-17T02:58:57.813Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 628127.66,
		"hash": "2a6d3e31be825f7494244d2eb48c8b28bc1a26fdab1db4ac79f0ab48eb5b7946"
	},
	{
		"id": "93c175a13cd2",
		"ts": "2026-12-17T02:58:58.016Z",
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
		"liquidityUsd": 959467.09,
		"hash": "93c175a13cd22dcd374fe591fe3eebeed6c0d86bce54ffdc9ebab5b05dc39cc0"
	},
	{
		"id": "c7f3dc0e1ff3",
		"ts": "2026-12-17T02:58:58.206Z",
		"symbol": "BUNKER",
		"token": "0xCe16Ef461d88256D2D80DFD31F0D9E7a9fD59213",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 95167.62,
		"hash": "c7f3dc0e1ff347326f5a4dd6d4735f410af5a5cc8bda6ce2e2495b13fd0c4491"
	},
	{
		"id": "805e1ccb3722",
		"ts": "2026-12-17T02:58:58.417Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4737309.29,
		"hash": "805e1ccb37225bfdcb2cf4fd61b9046a82c93b01a28de9b8714f423a88e68f9c"
	},
	{
		"id": "fa5475654273",
		"ts": "2026-12-16T22:52:21.616Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 66809337.61,
		"hash": "fa54756542734cb047978d683856a933a9ea2129bcec78b77258f0ed79acc93a"
	},
	{
		"id": "53bbf3853b01",
		"ts": "2026-12-16T22:52:22.253Z",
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
		"liquidityUsd": 21442396.52,
		"hash": "53bbf3853b01a088e5c58baa536cb908ef69bc4566587d3bae3016c552740bbd"
	},
	{
		"id": "a02373f06456",
		"ts": "2026-12-16T22:52:22.497Z",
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
		"liquidityUsd": 259271.54,
		"hash": "a02373f064566576c173f958118eb9a7d83d2ed71c79cb1783de61eda9c87e6a"
	},
	{
		"id": "5256579244cd",
		"ts": "2026-12-16T22:52:22.736Z",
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
		"liquidityUsd": 2281955.81,
		"hash": "5256579244cde49b832c475cbf635e7e6f77993f13300b0907f857455b334c1f"
	},
	{
		"id": "3d3b66ca6bdd",
		"ts": "2026-12-16T22:52:22.974Z",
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
		"liquidityUsd": 399019.55,
		"hash": "3d3b66ca6bdd88ac4b3aec7919653771a9a4507dfbd2f1a4458dd4aa318a1e30"
	},
	{
		"id": "c7e1a2005ca9",
		"ts": "2026-12-16T22:52:23.232Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 619825.23,
		"hash": "c7e1a2005ca9070e23608d5eb73afd1c664e0e5508fdbc9819a56d0983837ff7"
	},
	{
		"id": "fd0a613ed625",
		"ts": "2026-12-16T22:52:23.487Z",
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
		"liquidityUsd": 711296.33,
		"hash": "fd0a613ed625a73369e816a125206171cfcf37fb484d2d845cf4715c5e88aaec"
	},
	{
		"id": "6ff4b26e1e4c",
		"ts": "2026-12-16T22:52:23.725Z",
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
		"liquidityUsd": 1865705.51,
		"hash": "6ff4b26e1e4c9848d16a6e9c9c2955bd2c0d86089dbb13ce98396eea2b8755d1"
	},
	{
		"id": "582c3c89c606",
		"ts": "2026-12-16T22:52:23.984Z",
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
		"liquidityUsd": 613360.33,
		"hash": "582c3c89c606ff28e8ca9aee6e69fd74e037cdb4f219be40bd2ccefcfa493b97"
	},
	{
		"id": "414fa398b2a2",
		"ts": "2026-12-16T22:52:24.216Z",
		"symbol": "GEN",
		"token": "0xDcDd3A0425770Fea7f4D90FD8810e08FDe6b2CA9",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_can_change_balance",
			"mintable",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 708364.96,
		"hash": "414fa398b2a2b5e708d4bd25979c4d49de163986d6750bcfbd050d7697a60127"
	},
	{
		"id": "717d1224191a",
		"ts": "2026-12-16T22:52:24.439Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 612583.3,
		"hash": "717d1224191a3cc51d7f47a00453e07935cdddfaa1238366beba80c8f0a223af"
	},
	{
		"id": "2a5330f18076",
		"ts": "2026-12-16T22:52:24.679Z",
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
		"liquidityUsd": 1027906.05,
		"hash": "2a5330f18076655f24a0476d822dcb13568fee31bfd8b7ab76be15e33527dd9d"
	},
	{
		"id": "84f024981b15",
		"ts": "2026-12-16T22:52:24.901Z",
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
		"liquidityUsd": 4024542.59,
		"hash": "84f024981b15a04d799daa3ba33919d195a0ebdab696e5ad11576d0281187b8a"
	},
	{
		"id": "91aeb0f9e943",
		"ts": "2026-12-16T22:52:25.122Z",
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
		"liquidityUsd": 6150169.48,
		"hash": "91aeb0f9e943a077ee2c7bcde0930ff4cce81cb6bf2ac5a91e7038e4946c30ee"
	},
	{
		"id": "34ce04b16d08",
		"ts": "2026-12-16T22:52:25.342Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 674771.54,
		"hash": "34ce04b16d0884cee2d06b34837b332b14512e55483f90b6b34e82b2f8a9e1e5"
	},
	{
		"id": "97ad136e7e72",
		"ts": "2026-12-16T22:52:25.562Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 628490.95,
		"hash": "97ad136e7e72533730e200205b97f39ff020986c9dd8743e45bae18107594f21"
	},
	{
		"id": "bb573fe01a5c",
		"ts": "2026-12-16T22:52:25.796Z",
		"symbol": "CLANK",
		"token": "0xd08ff437a674571d7661A0D8AE9E324A6725CCCc",
		"score": 80,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.6,
		"flags": [
			"medium_liquidity",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 45437.45,
		"hash": "bb573fe01a5c3f6d819579b25dfa62001b503a8ca9d910430c96e364ed34b165"
	},
	{
		"id": "677ff347b900",
		"ts": "2026-12-16T22:52:26.041Z",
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
		"liquidityUsd": 904503.19,
		"hash": "677ff347b900d6f1c99d685d19cb82a137acec52ae28eef240211b42f5b945f2"
	},
	{
		"id": "a5e81feada3b",
		"ts": "2026-12-16T22:52:26.278Z",
		"symbol": "BUNKER",
		"token": "0xCe16Ef461d88256D2D80DFD31F0D9E7a9fD59213",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 111186.87,
		"hash": "a5e81feada3b6676c2eee7314ae58df826674560483ac4d39ec7596dace4ee71"
	},
	{
		"id": "282087612b28",
		"ts": "2026-12-16T22:52:26.500Z",
		"symbol": "DRV",
		"token": "0x9d0E8f5b25384C7310CB8C6aE32C8fbeb645d083",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 2547476.12,
		"hash": "282087612b287fae8aaa26eabac26e30370f4122ed985515763b274d6dacab95"
	},
	{
		"id": "b1e376adb073",
		"ts": "2026-12-16T15:46:29.491Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 65014747.39,
		"hash": "b1e376adb073bf27d09dfaa6e9c64c86dd8974b00869d5e68398e206e132f2a0"
	},
	{
		"id": "d2717c42afe4",
		"ts": "2026-12-16T15:46:29.826Z",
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
		"liquidityUsd": 20095355.43,
		"hash": "d2717c42afe4af07502f738514fae112e90351c9af48961fd831b446f7983164"
	},
	{
		"id": "d57b25ea2028",
		"ts": "2026-12-16T15:46:30.069Z",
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
		"liquidityUsd": 257986.85,
		"hash": "d57b25ea2028fe2bf0df9883180bc3fbd8c1b1234802a1aee058c462c2c98c75"
	},
	{
		"id": "2fbdfc5f4eee",
		"ts": "2026-12-16T15:46:30.290Z",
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
		"liquidityUsd": 2256164.33,
		"hash": "2fbdfc5f4eee6ed0b7fcf25f5f58b4cc0c51b058f7cf02194b65c878c7d479ca"
	},
	{
		"id": "502d8dd31d1d",
		"ts": "2026-12-16T15:46:30.539Z",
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
		"liquidityUsd": 399019.55,
		"hash": "502d8dd31d1db47faedb796f1fafa6399fa5dcb65f90b6daa3169148d017e5b1"
	},
	{
		"id": "b65399f07d87",
		"ts": "2026-12-16T15:46:30.768Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 630589,
		"hash": "b65399f07d87757761d445e7f84a52c6ac1a25bb02ddb64e4694b8cabc6e469f"
	}
]
