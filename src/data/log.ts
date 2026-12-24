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
	"updatedAt": "2026-12-24T08:15:04.473Z",
	"tokensScored": 25000,
	"verdictsIssued": 25000,
	"safe": 21183,
	"risky": 1753,
	"likelyRug": 2064,
	"ticks": 1396
}

export const verdicts: AgentVerdict[] = [
	{
		"id": "e74a09ee0e45",
		"ts": "2026-12-24T08:14:59.096Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 72670020.51,
		"hash": "e74a09ee0e45a49d572ac8f173dafb35449e2a76fba10140d496255b1719842c"
	},
	{
		"id": "b18e5ac27ea2",
		"ts": "2026-12-24T08:14:59.578Z",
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
		"liquidityUsd": 23827279.24,
		"hash": "b18e5ac27ea23c73b003c39e9a2871017d47217c1b003db47918ac18f8bbd28b"
	},
	{
		"id": "1fe3e795a614",
		"ts": "2026-12-24T08:14:59.923Z",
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
		"liquidityUsd": 284979.77,
		"hash": "1fe3e795a614b38ff55572ce7426f6853034dedaa6183af71a62a5d56a112883"
	},
	{
		"id": "8dc1296288d3",
		"ts": "2026-12-24T08:15:00.126Z",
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
		"liquidityUsd": 2410940.42,
		"hash": "8dc1296288d31c6a1c41ea4a48c561d93d2532d84a3149abf76eb67a712b4242"
	},
	{
		"id": "f0134aefb83a",
		"ts": "2026-12-24T08:15:00.462Z",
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
		"liquidityUsd": 326213.4,
		"hash": "f0134aefb83adf112060e885bab90dad95d91e005b4250c364c7480b4c9cfe1c"
	},
	{
		"id": "d59702b3a910",
		"ts": "2026-12-24T08:15:00.765Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 687814.59,
		"hash": "d59702b3a9103d8b261dd3a260e33613bf79fce5b383a41f93a5aa1147f6df98"
	},
	{
		"id": "9bf6e9ff90bf",
		"ts": "2026-12-24T08:15:01.017Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 3358769.78,
		"hash": "9bf6e9ff90bf304a2ea00ddbd8f5ffda97f101a57ba65536b1d9d37a932bc7bd"
	},
	{
		"id": "bbc1cc3847a2",
		"ts": "2026-12-24T08:15:01.268Z",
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
		"liquidityUsd": 2237750.45,
		"hash": "bbc1cc3847a2f309e2cc58ca6574cfb56465bbeab78e0eec91bf4cd6c83b6356"
	},
	{
		"id": "d3b5382810dd",
		"ts": "2026-12-24T08:15:01.856Z",
		"symbol": "REPPO",
		"token": "0xFf8104251E7761163faC3211eF5583FB3F8583d6",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 272587.96,
		"hash": "d3b5382810ddc851ff6a0b138b043298e6a0d843f592222b924aabd88158a659"
	},
	{
		"id": "6dc9572db593",
		"ts": "2026-12-24T08:15:02.072Z",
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
		"liquidityUsd": 928242.63,
		"hash": "6dc9572db593f626ab920c5ff020a1bf504cd9c3235cca97835fce847ab6a9aa"
	},
	{
		"id": "9020969e0f73",
		"ts": "2026-12-24T08:15:02.290Z",
		"symbol": "AZL",
		"token": "0x931517E9502F9d52CDF6F5AC7fca7925e2A1BBA3",
		"score": 84,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.68,
		"flags": [
			"mintable",
			"pausable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 132037.75,
		"hash": "9020969e0f73a4d43af962ffab5ee1561ad63e279a5cb3e9f2cf94b12ec3c6f4"
	},
	{
		"id": "9bfa5705d682",
		"ts": "2026-12-24T08:15:02.522Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 812427.24,
		"hash": "9bfa5705d6824b162cc311a57011c8e8577d667303c24691c1bb3eaea0e9f146"
	},
	{
		"id": "6913faedc7a1",
		"ts": "2026-12-24T08:15:02.770Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 2240271.18,
		"hash": "6913faedc7a174bbc44a4974d9ef64abc065a432efe5dde0f1bc4caa055f94a9"
	},
	{
		"id": "5907325f6983",
		"ts": "2026-12-24T08:15:03.046Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 216289.99,
		"hash": "5907325f69837817d040bff5929ed1d699cd5d6766cea539213b283dddfd97ca"
	},
	{
		"id": "feec30e9dc42",
		"ts": "2026-12-24T08:15:03.294Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 889109.6,
		"hash": "feec30e9dc429ae54d088e60891ec4f173d94aa8c5f24c90a1b84e8fc2505d32"
	},
	{
		"id": "7095c62a1cae",
		"ts": "2026-12-24T08:15:03.488Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1519851.77,
		"hash": "7095c62a1caebb7372c8d1c97b97381db9ec725ac5a520e61acbed5d63462d3a"
	},
	{
		"id": "50e430edc282",
		"ts": "2026-12-24T08:15:03.780Z",
		"symbol": "KEYCAT",
		"token": "0x9a26F5433671751C3276a065f57e5a02D2817973",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 525181.27,
		"hash": "50e430edc282ad2435cba90c2d62f460c04107f07fa4ad6aaeced56d7cf07536"
	},
	{
		"id": "cc5c4bb45c40",
		"ts": "2026-12-24T08:15:03.983Z",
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
		"liquidityUsd": 7690323.39,
		"hash": "cc5c4bb45c4074a5fa218e1c814631e201006f60908e00112959458c2f37480d"
	},
	{
		"id": "1ff0f0c66a16",
		"ts": "2026-12-24T08:15:04.263Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1757887.16,
		"hash": "1ff0f0c66a169d99b1cf65038be42b5424aa62220d4d471ec5d2f7877839a396"
	},
	{
		"id": "65072ea5debd",
		"ts": "2026-12-24T08:15:04.473Z",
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
		"liquidityUsd": 1019803.7,
		"hash": "65072ea5debd0628b02a432a059ad0721a343cd16ffa1d13bd424b354504598c"
	},
	{
		"id": "5808d38850bf",
		"ts": "2026-12-24T01:07:24.220Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71816355.5,
		"hash": "5808d38850bfa326477f5252c645c9e59706ca6e5c46242ebcd119aca74d1018"
	},
	{
		"id": "00ecc3bd5b03",
		"ts": "2026-12-24T01:07:24.635Z",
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
		"liquidityUsd": 23209454.57,
		"hash": "00ecc3bd5b03384d4cb8c282ef3f64ecc65fbe6a227b651d3fbfb3113b651be6"
	},
	{
		"id": "7df100a77448",
		"ts": "2026-12-24T01:07:24.913Z",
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
		"liquidityUsd": 285843.15,
		"hash": "7df100a774489522b45199edfd9afb4edb51cb19ff6764a99872f11b10108f5e"
	},
	{
		"id": "d15307bf7573",
		"ts": "2026-12-24T01:07:25.159Z",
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
		"liquidityUsd": 2381378.03,
		"hash": "d15307bf7573d40bb2d8c662d02b65273f42eabcf696a461f07dd3cf6f248394"
	},
	{
		"id": "63954b08c3e3",
		"ts": "2026-12-24T01:07:25.440Z",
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
		"liquidityUsd": 318032.98,
		"hash": "63954b08c3e34d213580c340e04e61f6997e8f9c7d962b7576b395f2453962e2"
	},
	{
		"id": "2dce8071a603",
		"ts": "2026-12-24T01:07:25.706Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 689283.74,
		"hash": "2dce8071a60346722087b45b4979ef86743000ce4139c81c5d92bb930251c208"
	},
	{
		"id": "4ea1727dbdc9",
		"ts": "2026-12-24T01:07:25.970Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 2381378.03,
		"hash": "4ea1727dbdc92ef861fc926c00c25b1c1d610efc06dc8215c47c090d8b74bbe4"
	},
	{
		"id": "7474b44b6c87",
		"ts": "2026-12-24T01:07:26.213Z",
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
		"liquidityUsd": 2184529.81,
		"hash": "7474b44b6c8715d797c9e5574cf1149ff496c4e23ffec1d39068160f414b905f"
	},
	{
		"id": "b82f12bc8565",
		"ts": "2026-12-24T01:07:26.493Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 345708.7,
		"hash": "b82f12bc85650c05e7a7b26287557b2ea2b78c6c51224789c7d488e714407a45"
	},
	{
		"id": "ff6993f12384",
		"ts": "2026-12-24T01:07:26.753Z",
		"symbol": "REPPO",
		"token": "0xFf8104251E7761163faC3211eF5583FB3F8583d6",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 277804.48,
		"hash": "ff6993f12384c527fdfd50fc061898135a8ac915982a30eb67339b841732328e"
	},
	{
		"id": "194c999d5cbf",
		"ts": "2026-12-24T01:07:27.003Z",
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
		"liquidityUsd": 1002150.13,
		"hash": "194c999d5cbfa2c811edd334f7b1b75dbe2849b0cc04ba8c0fc0a474c24e0900"
	},
	{
		"id": "4b585457c43b",
		"ts": "2026-12-24T01:07:27.228Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 819558.65,
		"hash": "4b585457c43bab319e510df622b13cee4f4ecbc98bc3ba01ee9af8fa4f04374d"
	},
	{
		"id": "328c48bf6b47",
		"ts": "2026-12-24T01:07:27.486Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 844743.98,
		"hash": "328c48bf6b4740258ae0595da4fcfd70837b8c3b0e9de2dd3b5792b234f8034f"
	},
	{
		"id": "58d834f19dfe",
		"ts": "2026-12-24T01:07:27.757Z",
		"symbol": "AZL",
		"token": "0x931517E9502F9d52CDF6F5AC7fca7925e2A1BBA3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 106430.31,
		"hash": "58d834f19dfe31ce75330b55ee8dd21351e7fa8ddb788117cc07cb51155b1e9a"
	},
	{
		"id": "affd74f2bdc2",
		"ts": "2026-12-24T01:07:28.008Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2198672.52,
		"hash": "affd74f2bdc2ddbf5938d127b6aac93c268fef6a36d602b9de5fb3fb078f1b8a"
	},
	{
		"id": "83743379a39a",
		"ts": "2026-12-24T01:07:28.258Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1465076.97,
		"hash": "83743379a39a78db5c86876c301d67a986353119eef4a941001badf62cf946e0"
	},
	{
		"id": "18f9e0eb1be5",
		"ts": "2026-12-24T01:07:28.615Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 187647.81,
		"hash": "18f9e0eb1be5651b5b06ca959d1590f2d79e02000dbf9f8af741c7fd0744784e"
	},
	{
		"id": "02c32a7500e8",
		"ts": "2026-12-24T01:07:28.877Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 5303024.78,
		"hash": "02c32a7500e8fbb116c3ed0dedc0602a7b11b66cc5440b1c471917d8eb47dd92"
	},
	{
		"id": "d8356215de97",
		"ts": "2026-12-24T01:07:29.103Z",
		"symbol": "KEYCAT",
		"token": "0x9a26F5433671751C3276a065f57e5a02D2817973",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 511460.31,
		"hash": "d8356215de9782a99438cd987749728875ce5c5148a8002a24915c4a8a642f24"
	},
	{
		"id": "40bfd55eaa74",
		"ts": "2026-12-24T01:07:29.363Z",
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
		"liquidityUsd": 1096102.4,
		"hash": "40bfd55eaa7474b9f3bece3c069a9eb570c656e76e6d1c5c98fbe14119a13976"
	},
	{
		"id": "69b0959b18c5",
		"ts": "2026-12-23T20:26:00.048Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71414096.63,
		"hash": "69b0959b18c5d7999a97f1d23920db77e2c9131616003fef1d67f39a09e7734b"
	},
	{
		"id": "58cb2244c162",
		"ts": "2026-12-23T20:26:00.485Z",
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
		"liquidityUsd": 23216900.07,
		"hash": "58cb2244c1627213ff1bfa8d381d81d9c9e422c73848ebf98217cf38d3320e75"
	},
	{
		"id": "8632c8cd45e6",
		"ts": "2026-12-23T20:26:00.866Z",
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
		"liquidityUsd": 285503.17,
		"hash": "8632c8cd45e69f1b564c9a0a136161c258ca31c4153f826a4121160ddc7e18c3"
	},
	{
		"id": "f57c2375eda9",
		"ts": "2026-12-23T20:26:01.149Z",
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
		"liquidityUsd": 2386108.04,
		"hash": "f57c2375eda96425826292c9259d4f34be18c815854ae198dc9348213e88e151"
	},
	{
		"id": "ef6fadfd7251",
		"ts": "2026-12-23T20:26:01.553Z",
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
		"liquidityUsd": 318122.52,
		"hash": "ef6fadfd7251e97a342a1be9374c05e4723d0a40ef8b14e01bd2e7f9633d4cf3"
	},
	{
		"id": "2374c2b6aef0",
		"ts": "2026-12-23T20:26:01.778Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 680976.64,
		"hash": "2374c2b6aef08638b74be68ccf2bc786432cee14f4117f20bdce7f4e20d7223e"
	},
	{
		"id": "d1cfa5db883e",
		"ts": "2026-12-23T20:26:02.016Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4423067.96,
		"hash": "d1cfa5db883e6eca9deed0463d93c4c671fbb6408758aa838a58bc00e7d75f37"
	},
	{
		"id": "6e9440da02f3",
		"ts": "2026-12-23T20:26:02.550Z",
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
		"liquidityUsd": 2175818.68,
		"hash": "6e9440da02f3f1fbe17a337fa8c3ee270bd13adbb5c6e543fcade049fcfc990d"
	},
	{
		"id": "561a23a9500f",
		"ts": "2026-12-23T20:26:02.775Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 337009.64,
		"hash": "561a23a9500f2b488a26797a4318bc89ced3e3ecb51e8b2c1f5a83e87f4fa745"
	},
	{
		"id": "75e759dc8dc0",
		"ts": "2026-12-23T20:26:03.031Z",
		"symbol": "REPPO",
		"token": "0xFf8104251E7761163faC3211eF5583FB3F8583d6",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 271565.75,
		"hash": "75e759dc8dc02b07a8f01b86c47de9a2626c8714a612e9c10bdb85015690dc88"
	},
	{
		"id": "d709c207d41a",
		"ts": "2026-12-23T20:26:03.299Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 190793.28,
		"hash": "d709c207d41a6c09c19863b3e06b26da21d2f6330f121c0c027dc9cad6c982ad"
	},
	{
		"id": "a90b9ec60e5e",
		"ts": "2026-12-23T20:26:03.509Z",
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
		"liquidityUsd": 959296.54,
		"hash": "a90b9ec60e5efff758192689e4ff162df4b83353195ce84055b4450d842bca4a"
	},
	{
		"id": "6d45546a58d5",
		"ts": "2026-12-23T20:26:03.760Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 816873.92,
		"hash": "6d45546a58d54e0a073ca99bc4682e5c1ae5d7fdd1749f84b5459649e1e56be5"
	},
	{
		"id": "acd63bd269d4",
		"ts": "2026-12-23T20:26:03.971Z",
		"symbol": "AZL",
		"token": "0x931517E9502F9d52CDF6F5AC7fca7925e2A1BBA3",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 104579.73,
		"hash": "acd63bd269d44e98370355f4b1aa36d4601f78e31ec4ca780f694f877b24237f"
	},
	{
		"id": "7b91047416dc",
		"ts": "2026-12-23T20:26:04.223Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 852173.3,
		"hash": "7b91047416dc04f1c25f2061af11f33b9e94736e95e2386e486bb3db7cd1748d"
	},
	{
		"id": "0a5b95df4d09",
		"ts": "2026-12-23T20:26:04.432Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2194993.08,
		"hash": "0a5b95df4d093ffebb2a4f7f19961dd7998b384f75f0614ac168c6413b809530"
	},
	{
		"id": "e2bd41066512",
		"ts": "2026-12-23T20:26:04.682Z",
		"symbol": "chz",
		"token": "0x70c8392DE9b39a1E48d12A70Af6FF4Be25D6D0A2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 183123.25,
		"hash": "e2bd41066512605d44ba77cd12aeeb33803cb69a57c603857a2425269e403106"
	},
	{
		"id": "9b0bc24a452a",
		"ts": "2026-12-23T20:26:04.965Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1465601.39,
		"hash": "9b0bc24a452a0eb279333746c76567c386321b185fcc487fdcfbc0fd0aac6402"
	},
	{
		"id": "699e1d1befdd",
		"ts": "2026-12-23T20:26:05.217Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3307705.75,
		"hash": "699e1d1befddbefa968bfe9152993bbb03e2fc584b99a9b50df162bfc7dc8ada"
	},
	{
		"id": "fdc8686250dc",
		"ts": "2026-12-23T20:26:05.427Z",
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
		"liquidityUsd": 971911.86,
		"hash": "fdc8686250dc83b7a48338b881bce1a1179320ded0b217a12bc60d51212504a1"
	},
	{
		"id": "99a1054487ae",
		"ts": "2026-12-23T14:43:48.228Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 69867533.07,
		"hash": "99a1054487ae476fb9c5f179bc473883dda44dad770d6fa07fb52fc11b4619f5"
	},
	{
		"id": "9ece6757d2f8",
		"ts": "2026-12-23T14:43:48.918Z",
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
		"liquidityUsd": 22624948.68,
		"hash": "9ece6757d2f880638add59043586804ea8a5e2fbe986f7c3b539c4a39999fb4a"
	},
	{
		"id": "1531d0e8c503",
		"ts": "2026-12-23T14:43:49.323Z",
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
		"liquidityUsd": 281861.21,
		"hash": "1531d0e8c503d1aae5cd4f1ab4d41c9e625a77f38b6319aa81644c45f619e7ec"
	},
	{
		"id": "bd6ada5eb0b1",
		"ts": "2026-12-23T14:43:49.792Z",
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
		"liquidityUsd": 2370093.61,
		"hash": "bd6ada5eb0b1b9a1ca777121743633a63b545c2f8d7cecfbb5a1ad375ca66269"
	},
	{
		"id": "d0ea7d6d25bd",
		"ts": "2026-12-23T14:43:50.026Z",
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
		"liquidityUsd": 304146.78,
		"hash": "d0ea7d6d25bdfb714e18ff8f5f69f499ed5fb57d9ce9978fa037fb35ac7ecefe"
	},
	{
		"id": "ce1ca345afd8",
		"ts": "2026-12-23T14:43:50.497Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 679937.28,
		"hash": "ce1ca345afd826fde4972ab3e59ee139f3c5a261c24e0d77192948c8c3dcbfd4"
	},
	{
		"id": "e7d6f0c8c5a1",
		"ts": "2026-12-23T14:43:50.743Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 2370093.61,
		"hash": "e7d6f0c8c5a1f264e67edf993ac58a63de9bc9fc791ef03fbc48c60a100ac121"
	},
	{
		"id": "add4a43ead9d",
		"ts": "2026-12-23T14:43:50.999Z",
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
		"liquidityUsd": 2141224.25,
		"hash": "add4a43ead9dbae04a0e2f25033a5f6a4c4367719acca2f21ad771ab5d69a5bf"
	},
	{
		"id": "0346e497653c",
		"ts": "2026-12-23T14:43:51.232Z",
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
		"liquidityUsd": 941089.58,
		"hash": "0346e497653c4fa3a220b2d62a84f8b6476f4945d3d8a64590971717a288a3c8"
	},
	{
		"id": "8f1ef0c03748",
		"ts": "2026-12-23T14:43:51.478Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 335490.94,
		"hash": "8f1ef0c03748460746410e7b044e953ec8e35dfb1fd3b30b906ae0be625e58ea"
	},
	{
		"id": "307a51242233",
		"ts": "2026-12-23T14:43:51.679Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 207152.88,
		"hash": "307a51242233fcbc24ffdef95912232467f8b191c20e7df6ccc50954f39043b0"
	},
	{
		"id": "f884a253bf7a",
		"ts": "2026-12-23T14:43:51.915Z",
		"symbol": "chz",
		"token": "0x70c8392DE9b39a1E48d12A70Af6FF4Be25D6D0A2",
		"score": 85,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.7,
		"flags": [
			"new_pair_under_24h",
			"security_check_unavailable"
		],
		"liquidityUsd": 183123.25,
		"hash": "f884a253bf7a940d9a388b9b6c4a079099bc4742d710169a0ad31fe1d48b4aa1"
	},
	{
		"id": "84974d5db135",
		"ts": "2026-12-23T14:43:52.153Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 838014.12,
		"hash": "84974d5db135895399b4015d0fba63db6210bf7bce80c1e57579cb677a1dfa47"
	},
	{
		"id": "96ebe3319667",
		"ts": "2026-12-23T14:43:52.387Z",
		"symbol": "MIGGLES",
		"token": "0xB1a03EdA10342529bBF8EB700a06C60441fEf25d",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 248576.18,
		"hash": "96ebe33196677a3fb20a60d57a94021027b3c769c54fc60de487ef9869e04626"
	},
	{
		"id": "b280de1e3fdd",
		"ts": "2026-12-23T14:43:52.596Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2148235.57,
		"hash": "b280de1e3fdd255aee423dea537f6328bdb50bd77e5dccf05f68c19e1f48c718"
	},
	{
		"id": "4eb7f8244178",
		"ts": "2026-12-23T14:43:52.831Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 815582.26,
		"hash": "4eb7f8244178764da88034ba5bff89893f18b023488fd3aed8afc4770cb95108"
	},
	{
		"id": "5bd91f46b66b",
		"ts": "2026-12-23T14:43:53.032Z",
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
		"liquidityUsd": 4261058.77,
		"hash": "5bd91f46b66bd91c76f7e13166cb86f83e4a0b0f7097c826b40dbe70eafbd304"
	},
	{
		"id": "9811cce8cc8c",
		"ts": "2026-12-23T14:43:53.324Z",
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
		"liquidityUsd": 896209.74,
		"hash": "9811cce8cc8c1e11a8e9b8f1661542bda2c618b7ce4e8bda007575f5faa64759"
	},
	{
		"id": "3eb27aa34368",
		"ts": "2026-12-23T14:43:53.726Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 676574.14,
		"hash": "3eb27aa34368b91c5f2152b94dfeda43d040e76c7ba5fbe093192c00876448b7"
	},
	{
		"id": "2499bdeb1963",
		"ts": "2026-12-23T14:43:53.955Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 165816.24,
		"hash": "2499bdeb19631963c2e7724aee86e110e0520886602dd20008928f95822db55f"
	},
	{
		"id": "fc60e1bfb445",
		"ts": "2026-12-23T06:58:52.497Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 70933908.92,
		"hash": "fc60e1bfb445ec6eb8d5d62e6ba2b15bb885ef767d7dfc612e4a0597b3125b15"
	},
	{
		"id": "7a4ba70b5ede",
		"ts": "2026-12-23T06:58:52.782Z",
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
		"liquidityUsd": 23053364.8,
		"hash": "7a4ba70b5ede5b296c4f7e7c974950582d098c7a306e5334cf52b4eecd6007bc"
	},
	{
		"id": "3114bd1e6a1c",
		"ts": "2026-12-23T06:58:53.057Z",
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
		"liquidityUsd": 287247.89,
		"hash": "3114bd1e6a1c611af1e33b8a29437a1c3bd889409ac4c50c0820cacdc66e343d"
	},
	{
		"id": "f8619e5e5e1c",
		"ts": "2026-12-23T06:58:53.347Z",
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
		"liquidityUsd": 2375745.82,
		"hash": "f8619e5e5e1c55386085d294ef7bd721aa462b5336f2562b77122b89513e49a6"
	},
	{
		"id": "a14113e4cb5d",
		"ts": "2026-12-23T06:58:53.625Z",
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
		"liquidityUsd": 300385.68,
		"hash": "a14113e4cb5dd9f7ee12fadb06580c22c9a4abef84c1150fd8c2effce7ec56e8"
	},
	{
		"id": "5efdabddbade",
		"ts": "2026-12-23T06:58:53.881Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 678869.16,
		"hash": "5efdabddbade4aac60726919a8cfbc6c20bf922910f6b6b9ff85ea846d73b53d"
	},
	{
		"id": "d8001cbd2860",
		"ts": "2026-12-23T06:58:54.169Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4329009.32,
		"hash": "d8001cbd2860ba73a26d956ec9e1c3d4b84f0874134de219ecc523579daaebca"
	},
	{
		"id": "21c4d3d8cf56",
		"ts": "2026-12-23T06:58:54.442Z",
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
		"liquidityUsd": 2184380.58,
		"hash": "21c4d3d8cf56d5780a04741e01e683b87262d9a88b82873d56601bd3b8cf6a5d"
	},
	{
		"id": "4b223d7b162a",
		"ts": "2026-12-23T06:58:54.687Z",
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
		"liquidityUsd": 1001678.23,
		"hash": "4b223d7b162ab8b12b1a54d9979cbab765699767a3e289289528dbc6ad55d4b5"
	},
	{
		"id": "fd57cdc85f26",
		"ts": "2026-12-23T06:58:54.935Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 350851.32,
		"hash": "fd57cdc85f26c5617b802c3f36d9a8b8adc9bc4419a8f7823574ce3cc89524aa"
	},
	{
		"id": "d3b3dea65db6",
		"ts": "2026-12-23T06:58:55.166Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 237572.15,
		"hash": "d3b3dea65db617aedf0f9fa596bc227aa6eaf2ab89e594a5045da0637fcfc2e0"
	},
	{
		"id": "575629ca7e87",
		"ts": "2026-12-23T06:58:55.407Z",
		"symbol": "chz",
		"token": "0x70c8392DE9b39a1E48d12A70Af6FF4Be25D6D0A2",
		"score": 85,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.7,
		"flags": [
			"new_pair_under_24h",
			"security_check_unavailable"
		],
		"liquidityUsd": 183123.25,
		"hash": "575629ca7e87f8ac5108d53914107264dfda31be5fc2c46d2f4a7af55a1844e2"
	},
	{
		"id": "73e41f25729f",
		"ts": "2026-12-23T06:58:55.787Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 824415.18,
		"hash": "73e41f25729f71b7f66d293f8ef1d6755fe9857b632bfe9ee35469bae47fc9ac"
	},
	{
		"id": "34a9942b0542",
		"ts": "2026-12-23T06:58:56.042Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 197473.12,
		"hash": "34a9942b0542b684575e71711f7309c913d86dd0f2191a2b20884733c08ed47c"
	},
	{
		"id": "d256a0df49bc",
		"ts": "2026-12-23T06:58:56.273Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 678292.82,
		"hash": "d256a0df49bcb4544286be63b04ce7941f41bbc8b92ef112ea990730ea00ca15"
	},
	{
		"id": "0fffd9f2836f",
		"ts": "2026-12-23T06:58:56.500Z",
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
		"liquidityUsd": 4329022.77,
		"hash": "0fffd9f2836fcba1b2fc263f19875afbc0162171f52103cc0fc3d39858dda7e1"
	},
	{
		"id": "e5877436e41b",
		"ts": "2026-12-23T06:58:56.743Z",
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
		"liquidityUsd": 1024820.18,
		"hash": "e5877436e41b53da4e6255328b94183d9ea25897a34dda47c08867c691940647"
	},
	{
		"id": "aa9cf94ee1b3",
		"ts": "2026-12-23T06:58:57.000Z",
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
		"liquidityUsd": 7128533.83,
		"hash": "aa9cf94ee1b3bc5821ed5283b7e9df57a215ce5d416fa4f444b82356b2a77ff6"
	},
	{
		"id": "2be3638adab0",
		"ts": "2026-12-23T06:58:57.233Z",
		"symbol": "RATTLE",
		"token": "0xE103f172387c19f515E605d4fb64dA1dBe0DCcCC",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 50705.41,
		"hash": "2be3638adab0c697d81cf499424f8ccbad42d3a1f8cdff96c425186d0aa92a34"
	},
	{
		"id": "518a496a3194",
		"ts": "2026-12-23T06:58:57.461Z",
		"symbol": "vanry",
		"token": "0x07848a7b542a9cd856122C6c4Ab9ec87c44F8b63",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 70689.54,
		"hash": "518a496a3194f29b4078f777bc4e6216f526edc9603482e4a2f155d5366067df"
	},
	{
		"id": "bec571695f3e",
		"ts": "2026-12-23T00:59:04.454Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71244235.7,
		"hash": "bec571695f3efd1a1af48bff6b0d9380a4b88fe5509a4cf117650b81713da561"
	},
	{
		"id": "1548a7135e30",
		"ts": "2026-12-23T00:59:05.235Z",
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
		"liquidityUsd": 23140813.02,
		"hash": "1548a7135e30fe97217b049c88f580768fa33a315f093faa6263ec108c116e3b"
	},
	{
		"id": "da9fe2f12d65",
		"ts": "2026-12-23T00:59:05.515Z",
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
		"liquidityUsd": 290139.51,
		"hash": "da9fe2f12d659273e2f520b6c98a29e954503e04286621eff7503dd0494cc754"
	},
	{
		"id": "10594fce58e9",
		"ts": "2026-12-23T00:59:05.801Z",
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
		"liquidityUsd": 2411799.67,
		"hash": "10594fce58e9df50f151a0a5b707c4bfa7a43025b198e4e6e78c4cfd752fec8d"
	},
	{
		"id": "c16b7fe6adcb",
		"ts": "2026-12-23T00:59:06.081Z",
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
		"liquidityUsd": 302613.96,
		"hash": "c16b7fe6adcbe9f98b712a96167bf31eabbabd9fd219b1dd16f1b7541e98b88e"
	},
	{
		"id": "045a80c8501f",
		"ts": "2026-12-23T00:59:06.358Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 693710.18,
		"hash": "045a80c8501f7e619514344c69efcafb90eb4691f1475bec55923df28b800178"
	},
	{
		"id": "cd5db9ca58a1",
		"ts": "2026-12-23T00:59:06.645Z",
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
		"liquidityUsd": 864534.2,
		"hash": "cd5db9ca58a1309155bf8c9c7ac786eeda5d5aa15fb49315134d8c750aa73bc4"
	},
	{
		"id": "e8e3b7dc3bed",
		"ts": "2026-12-23T00:59:06.921Z",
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
		"liquidityUsd": 2208723.68,
		"hash": "e8e3b7dc3bedab1aadb747cb06a2c54b8654f17e511655c9eb6f8c1dde46e7a4"
	},
	{
		"id": "2e3c0284926b",
		"ts": "2026-12-23T00:59:07.328Z",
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
		"liquidityUsd": 864140.8,
		"hash": "2e3c0284926b1d75acd0607d5abf93be510dcca38ef7c6e637f5df09f59a050d"
	},
	{
		"id": "922e0a567978",
		"ts": "2026-12-23T00:59:07.604Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 186043.46,
		"hash": "922e0a567978663415d2c2f09b8e8a3ccb8444a94e719124c6196241acdaace5"
	},
	{
		"id": "e1f4b7b3affb",
		"ts": "2026-12-23T00:59:07.866Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 214555.66,
		"hash": "e1f4b7b3affb174bf6597978254c0bd2651b799e5c49820422f0c1ebe0fc1006"
	},
	{
		"id": "b5f343d81ac7",
		"ts": "2026-12-23T00:59:08.128Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 372028.1,
		"hash": "b5f343d81ac7f21ca9d27226e986a48201d1c81996d083f6710f486c6b0bdc31"
	},
	{
		"id": "7854dfac5e11",
		"ts": "2026-12-23T00:59:08.430Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 687390.23,
		"hash": "7854dfac5e1136880c7426fff8cb832a5507db97262ab1d115e744b6924e25a9"
	},
	{
		"id": "04ece1d3083c",
		"ts": "2026-12-23T00:59:08.701Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 832031.25,
		"hash": "04ece1d3083ca6bb2d7d0deed87d543a51f6a502c69265f91422f5c48152242c"
	},
	{
		"id": "ebd5bbcd2173",
		"ts": "2026-12-23T00:59:08.961Z",
		"symbol": "chz",
		"token": "0x70c8392DE9b39a1E48d12A70Af6FF4Be25D6D0A2",
		"score": 85,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.7,
		"flags": [
			"new_pair_under_24h",
			"security_check_unavailable"
		],
		"liquidityUsd": 183123.25,
		"hash": "ebd5bbcd217387c4ea5da2b6f0df60d443351cfdae9fdb756bb8383da2da551c"
	},
	{
		"id": "02eb24d7b482",
		"ts": "2026-12-23T00:59:09.224Z",
		"symbol": "RATTLE",
		"token": "0xE103f172387c19f515E605d4fb64dA1dBe0DCcCC",
		"score": 80,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.6,
		"flags": [
			"medium_liquidity",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 45196.63,
		"hash": "02eb24d7b4822659536c22443e474747f24dd415506f89de404255c9956394b7"
	},
	{
		"id": "4b371f096b74",
		"ts": "2026-12-23T00:59:09.486Z",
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
		"liquidityUsd": 4353664.37,
		"hash": "4b371f096b74e36f0f3ca7a90af419d556ab150e1c3212c6fa7d1ea9792f7857"
	},
	{
		"id": "1310f49aa01b",
		"ts": "2026-12-23T00:59:09.763Z",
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
		"liquidityUsd": 7081303.53,
		"hash": "1310f49aa01b2ea1f52195cf1c737c6793a024e0a6125a7a0f475d81fdf7585e"
	},
	{
		"id": "10e3a6b24ab1",
		"ts": "2026-12-23T00:59:10.023Z",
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
		"liquidityUsd": 891374.42,
		"hash": "10e3a6b24ab126006e319de26c98e1b7e3e4a3463efa40c6a512c108719a1c4d"
	},
	{
		"id": "ca266ea497bc",
		"ts": "2026-12-23T00:59:10.284Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2876745.72,
		"hash": "ca266ea497bc376faeaae5861ac47b06cdc4bb36b08f3d784fdde27cb3d59a94"
	},
	{
		"id": "4994445bd4d7",
		"ts": "2026-12-22T20:10:21.952Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 69645549.56,
		"hash": "4994445bd4d7f323c5796776ce5f8461160b35308a848ee490c4dea1df80d3a1"
	},
	{
		"id": "d3deadba90c7",
		"ts": "2026-12-22T20:10:22.405Z",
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
		"liquidityUsd": 22569940.16,
		"hash": "d3deadba90c70dfe8bf5e0f22a5476fee0e7e87e931063a0485d83438fd52e76"
	},
	{
		"id": "67a148345c9d",
		"ts": "2026-12-22T20:10:22.664Z",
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
		"liquidityUsd": 281177.77,
		"hash": "67a148345c9def502ec1015613f0423b713e789151a2c645398b302436c156d1"
	},
	{
		"id": "a59e4cd50208",
		"ts": "2026-12-22T20:10:22.922Z",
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
		"liquidityUsd": 2384405.63,
		"hash": "a59e4cd5020823a925aca56c59eb293b7b39045e81418cddceea1e7765904cbc"
	},
	{
		"id": "d2ca24060ab7",
		"ts": "2026-12-22T20:10:23.176Z",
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
		"liquidityUsd": 294509.47,
		"hash": "d2ca24060ab70a7d7e153b4bde7a129197396a8bf011b9b133c2ffcd47de020b"
	},
	{
		"id": "5c81798c50ba",
		"ts": "2026-12-22T20:10:23.430Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 661640.43,
		"hash": "5c81798c50badbc0a6c34e70201e0171eb4a77568067516ac620a1323c900e09"
	},
	{
		"id": "a392ed6b40b3",
		"ts": "2026-12-22T20:10:23.693Z",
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
		"liquidityUsd": 860440.44,
		"hash": "a392ed6b40b327e08901cfc69dc5ff4b994b9e2e3075c9deca2a74d35402dd6f"
	},
	{
		"id": "557a1d6df261",
		"ts": "2026-12-22T20:10:23.962Z",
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
		"liquidityUsd": 2130884.56,
		"hash": "557a1d6df261309fddd7139004ee2a5ec9d28b6d821d5096f2350e2c7632ff0d"
	},
	{
		"id": "7b2fc01595b9",
		"ts": "2026-12-22T20:10:24.211Z",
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
		"liquidityUsd": 861087.46,
		"hash": "7b2fc01595b961f757c64534eae66dad3c722194570de1f52d458bf3e9d18293"
	},
	{
		"id": "c781e43646f3",
		"ts": "2026-12-22T20:10:24.547Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 174335.83,
		"hash": "c781e43646f3dae7274bebada607f14d51facc1435d861269ecc871566d7a317"
	},
	{
		"id": "2cb2d103f172",
		"ts": "2026-12-22T20:10:24.784Z",
		"symbol": "RATTLE",
		"token": "0xE103f172387c19f515E605d4fb64dA1dBe0DCcCC",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 64475.79,
		"hash": "2cb2d103f17285fda8f9579700cb4039f23c0fcb318b88f2b93ebee29b7ffd30"
	},
	{
		"id": "ecdc1cdf198b",
		"ts": "2026-12-22T20:10:25.021Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 349220.11,
		"hash": "ecdc1cdf198b5684ea9b72c58cfeb024c08cbf95c074343676a29a49c46c1ffe"
	},
	{
		"id": "bb23a71075eb",
		"ts": "2026-12-22T20:10:25.258Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 783710.16,
		"hash": "bb23a71075eb504ef06655e053d092f82cffb3119313142b65f56776b28cfb33"
	},
	{
		"id": "98f3f185fb69",
		"ts": "2026-12-22T20:10:25.494Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 250968.73,
		"hash": "98f3f185fb699f1fc6196643447f584b53cbb1a9d6ae019af1ca0f6f349d4bfd"
	},
	{
		"id": "d2217986c1d7",
		"ts": "2026-12-22T20:10:25.733Z",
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
		"liquidityUsd": 4308735.98,
		"hash": "d2217986c1d706d491cd34e430d4943112db491aec7257f72aa704ae7b74957a"
	},
	{
		"id": "198c287b0617",
		"ts": "2026-12-22T20:10:25.970Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 664731.44,
		"hash": "198c287b06170cb970e6f7fdab744a60bed0bec9e1bcce977054a2494496217d"
	},
	{
		"id": "33fa437bba31",
		"ts": "2026-12-22T20:10:26.208Z",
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
		"liquidityUsd": 6984238.96,
		"hash": "33fa437bba31bc3c0f14d802a53dd63df6c915befad6734c08c1d53e5bbef32e"
	},
	{
		"id": "2e2e77b65834",
		"ts": "2026-12-22T20:10:26.447Z",
		"symbol": "GOOSE",
		"token": "0x4339E60CD4725e9b5B4c93D01D5d50004dBE0686",
		"score": 65,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.3,
		"flags": [
			"medium_liquidity",
			"new_pair_under_24h",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 41555.47,
		"hash": "2e2e77b658343627e2fbeef5c54122c874d765f0063df529a95a9739b078ecec"
	},
	{
		"id": "6af792dfa188",
		"ts": "2026-12-22T20:10:26.683Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 664911.99,
		"hash": "6af792dfa188df6b53e282207e9b52af83f9759f38cd59fcdafd3493ed2b26d0"
	},
	{
		"id": "48d5f0e7e41b",
		"ts": "2026-12-22T20:10:26.921Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 5582893.9,
		"hash": "48d5f0e7e41b55182bca4b7c841bdef46f01d7570b6e6699500e2f69ed7454c7"
	},
	{
		"id": "10877ca7995a",
		"ts": "2026-12-22T13:25:07.134Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 67367529.5,
		"hash": "10877ca7995a1ffefb1d03d6186506a5dc061cc1235a638bc060c7ed72df9dbe"
	},
	{
		"id": "c66f4addcc33",
		"ts": "2026-12-22T13:25:07.499Z",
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
		"liquidityUsd": 22091771.82,
		"hash": "c66f4addcc3300a8ec61e4a68fe734f73264d870f4a35b5f66e9a38132c15797"
	},
	{
		"id": "a25066e6cd12",
		"ts": "2026-12-22T13:25:07.872Z",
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
		"liquidityUsd": 278771.49,
		"hash": "a25066e6cd1230d5b7a21e7e6d66c218d266c687d7a2d0399955d73aebf8129a"
	},
	{
		"id": "9b93b53c1f4b",
		"ts": "2026-12-22T13:25:08.076Z",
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
		"liquidityUsd": 2386360.52,
		"hash": "9b93b53c1f4b7dc634d67eafb40d1e566ebe63ad6b16a4bfa6a0c495467fbb6d"
	},
	{
		"id": "70576acf3ee8",
		"ts": "2026-12-22T13:25:08.307Z",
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
		"liquidityUsd": 293398.6,
		"hash": "70576acf3ee8e359674c676f1336003c394b6df79ecfa75751459a1b4a04773e"
	},
	{
		"id": "6f8cb65fcd80",
		"ts": "2026-12-22T13:25:08.502Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 662508.45,
		"hash": "6f8cb65fcd80e2c770eed7f5a7597f2e7269ca2aef8319da7c0803512da116e6"
	},
	{
		"id": "0cb069213c0d",
		"ts": "2026-12-22T13:25:08.686Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4246654.17,
		"hash": "0cb069213c0d42b0f8ae6bef4694ea25eafaeeddf557314a8f3a9b31b96e63d8"
	},
	{
		"id": "95c852dd510e",
		"ts": "2026-12-22T13:25:08.893Z",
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
		"liquidityUsd": 1998918.38,
		"hash": "95c852dd510ec6c1cb799b5ee1acfd0c656d6729c6f5d1fc917257ff2e8df63c"
	},
	{
		"id": "87735ec9c07f",
		"ts": "2026-12-22T13:25:09.077Z",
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
		"liquidityUsd": 829231.93,
		"hash": "87735ec9c07f17978d364c55a75f8e6daa2247d5691f0054b0a5d1c53d809a71"
	},
	{
		"id": "da8c8d29751b",
		"ts": "2026-12-22T13:25:09.290Z",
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
		"liquidityUsd": 199716.81,
		"hash": "da8c8d29751b78b6fd7618a93a9300496bfb43bc49923d52ed91f7e3958e7dbf"
	},
	{
		"id": "2bdbb1379d21",
		"ts": "2026-12-22T13:25:09.476Z",
		"symbol": "RATTLE",
		"token": "0xE103f172387c19f515E605d4fb64dA1dBe0DCcCC",
		"score": 75,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.5,
		"flags": [
			"new_pair_under_24h",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 59807.85,
		"hash": "2bdbb1379d2140ab3c27c40473271f2b2073bd7c63bfb52744c362c4a54f7aa8"
	},
	{
		"id": "c963c19d2997",
		"ts": "2026-12-22T13:25:09.686Z",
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
		"liquidityUsd": 6927278.74,
		"hash": "c963c19d299771cd7b9e5c364ea46c149af3a51a8f80751e6cb4ab2b7c5ca0d8"
	},
	{
		"id": "b96e55add446",
		"ts": "2026-12-22T13:25:09.962Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 675188.58,
		"hash": "b96e55add446b2b5799d79ff880bc3c54b45bc4d7a2ea94b4c0f67fdc802130f"
	},
	{
		"id": "c7221841d26a",
		"ts": "2026-12-22T13:25:10.160Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 268351.6,
		"hash": "c7221841d26a23ff7cb0a58c8a56a17842935d1fc617f18ac4454cb0696424d3"
	},
	{
		"id": "58b6a515e757",
		"ts": "2026-12-22T13:25:10.366Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 771439.3,
		"hash": "58b6a515e7576ed0a6ef0611ef2d567b031d997193567390dea4eabaf880bd76"
	},
	{
		"id": "0ddd79799dba",
		"ts": "2026-12-22T13:25:10.563Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 653047.74,
		"hash": "0ddd79799dba2d867e5fa8abc2be36b5ffd7fe47a0a94195642f9b9cd586c387"
	},
	{
		"id": "62e34ff959ec",
		"ts": "2026-12-22T13:25:10.762Z",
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
		"liquidityUsd": 4240437.81,
		"hash": "62e34ff959ec43b4ae219dd01dee864040e1bfb13867f090e4c2ff5be927b53b"
	},
	{
		"id": "f95f7ae14b2d",
		"ts": "2026-12-22T13:25:10.959Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2969143.29,
		"hash": "f95f7ae14b2d4fbbddb187ab245120699ec98176777ff8d488fd2e966b0f5780"
	},
	{
		"id": "b482741cd50e",
		"ts": "2026-12-22T13:25:11.185Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 376362.75,
		"hash": "b482741cd50e102fad2d562c1277ccaabe41b5f644b910a53d3de94ebaea50ba"
	},
	{
		"id": "aaa8a90998c6",
		"ts": "2026-12-22T13:25:11.377Z",
		"symbol": "GOOSE",
		"token": "0x4339E60CD4725e9b5B4c93D01D5d50004dBE0686",
		"score": 65,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.3,
		"flags": [
			"medium_liquidity",
			"new_pair_under_24h",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 44485.91,
		"hash": "aaa8a90998c65e4195d2d6d9235738b3f9118cfaa234ce35caf9a9136b7f8717"
	},
	{
		"id": "32787d1d4dff",
		"ts": "2026-12-22T05:24:09.530Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 68029671.8,
		"hash": "32787d1d4dffe7709f3f3c0b94587b39664477e2f68b118cdfc9fa6ce012c44b"
	},
	{
		"id": "a1cf594dca67",
		"ts": "2026-12-22T05:24:10.216Z",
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
		"liquidityUsd": 22053266.28,
		"hash": "a1cf594dca6721f33da726f65d079d30bf900e1325dbd9f975a4b1fd813731c3"
	},
	{
		"id": "08079697aedc",
		"ts": "2026-12-22T05:24:10.451Z",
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
		"liquidityUsd": 283083.57,
		"hash": "08079697aedc39e06219fc48e5c8b5dbed30a31c534bb7d83a3a06ad4f789d71"
	},
	{
		"id": "fbd4a551655e",
		"ts": "2026-12-22T05:24:10.718Z",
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
		"liquidityUsd": 2405530.75,
		"hash": "fbd4a551655efc407720cca488cdf077c38e807e88d9c0b170aebb1c61c328c7"
	},
	{
		"id": "380ceecd23b9",
		"ts": "2026-12-22T05:24:10.975Z",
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
		"liquidityUsd": 294576.63,
		"hash": "380ceecd23b9e8a57c8c30040adfe9f1e531952a0021e10227c13e267f2833fc"
	},
	{
		"id": "9b7bb18afcfb",
		"ts": "2026-12-22T05:24:11.216Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 665666.3,
		"hash": "9b7bb18afcfb748b71c33c1b5a940c3330d0a580f53d7359b1402d06f140bdb1"
	},
	{
		"id": "b9ac0bddd9a4",
		"ts": "2026-12-22T05:24:11.464Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4291721.09,
		"hash": "b9ac0bddd9a43ff54106985d0c390ee6f5d9f4836b2386b8818e7d2e3771a745"
	},
	{
		"id": "94039946cca7",
		"ts": "2026-12-22T05:24:11.788Z",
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
		"liquidityUsd": 2029144.82,
		"hash": "94039946cca7d584f0f2f2de1dee713ca18a657f401d5c52c5adfdbb701f8c37"
	},
	{
		"id": "117d38ef5a79",
		"ts": "2026-12-22T05:24:12.022Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 267189.8,
		"hash": "117d38ef5a796c1cb3cc6cdb788b894bf21e254bf3d44db61d17c8850c05ddcf"
	},
	{
		"id": "a4c1ac95b266",
		"ts": "2026-12-22T05:24:12.275Z",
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
		"liquidityUsd": 159044.84,
		"hash": "a4c1ac95b266fd0026a00b137002cf5d6b5fe0198c76c450b315a361328f49f1"
	},
	{
		"id": "b9b74427d531",
		"ts": "2026-12-22T05:24:12.497Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 682854.85,
		"hash": "b9b74427d53178586870138fb8280c48f213141f3baa7699f515fcce9f340f54"
	},
	{
		"id": "a09f10e2b396",
		"ts": "2026-12-22T05:24:12.735Z",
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
		"liquidityUsd": 4294063.41,
		"hash": "a09f10e2b396bf51552e19c71868266d091f8e7728cebf00326ca819e6c508f0"
	},
	{
		"id": "3dcc58b8319e",
		"ts": "2026-12-22T05:24:12.953Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 788534.92,
		"hash": "3dcc58b8319e21191cceb778eb5617a7cd110fa84215211a0b84a044a3aa2e70"
	},
	{
		"id": "157060e5243b",
		"ts": "2026-12-22T05:24:13.173Z",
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
		"liquidityUsd": 7016979.56,
		"hash": "157060e5243ba755540da6d727876a5f7f48030840a2c046e3fc9d93f42e08d0"
	},
	{
		"id": "71ebfab5b16c",
		"ts": "2026-12-22T05:24:13.408Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 384044.37,
		"hash": "71ebfab5b16cb29a32e276eef90a95a8653b1295899c453bd79bb646a68adedb"
	},
	{
		"id": "cf8442e212b4",
		"ts": "2026-12-22T05:24:13.627Z",
		"symbol": "RATTLE",
		"token": "0xE103f172387c19f515E605d4fb64dA1dBe0DCcCC",
		"score": 65,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.3,
		"flags": [
			"medium_liquidity",
			"new_pair_under_24h",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 46417.31,
		"hash": "cf8442e212b45487bac08623b126b1c83563f1d38af2f341f81f5a705b2442a0"
	},
	{
		"id": "24a798ab8c0f",
		"ts": "2026-12-22T05:24:13.848Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2901231.42,
		"hash": "24a798ab8c0fa0febf392a1d11c8636b0522bda0f44f9fab0dcb207085e997f5"
	},
	{
		"id": "6dc732aa005d",
		"ts": "2026-12-22T05:24:14.083Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 656553.42,
		"hash": "6dc732aa005d2033a928f985a2be3137b84e88557c58f37238d6ac120784bd8a"
	},
	{
		"id": "c8df12797f71",
		"ts": "2026-12-22T05:24:14.302Z",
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
		"liquidityUsd": 842314.72,
		"hash": "c8df12797f71f24ebeecc632eea96b13ba3cd5e42b13bd196815b5bec951b4ff"
	},
	{
		"id": "e7869e450924",
		"ts": "2026-12-22T05:24:14.520Z",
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
		"liquidityUsd": 963915.33,
		"hash": "e7869e45092400a32e8dca00865b4214c648c70e30ca8cff7d1ebbf00cc7084f"
	},
	{
		"id": "c74d51da7f8f",
		"ts": "2026-12-21T23:25:48.830Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 68228082.22,
		"hash": "c74d51da7f8f03098b9bab83ce74fda656845180b2078a316acc0a54648336f0"
	},
	{
		"id": "e35f31e61873",
		"ts": "2026-12-21T23:25:49.280Z",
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
		"liquidityUsd": 21779792.72,
		"hash": "e35f31e61873f5aa429af78f353d56cfcdbcb188a8994a6d86e58ed6e5ac5fb4"
	},
	{
		"id": "548407e12ac6",
		"ts": "2026-12-21T23:25:49.530Z",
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
		"liquidityUsd": 280745.99,
		"hash": "548407e12ac64e81ebe47c8398e31b90ebfe743147c6a23b0fd3e05fa25432d7"
	},
	{
		"id": "de60ec73715f",
		"ts": "2026-12-21T23:25:49.819Z",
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
		"liquidityUsd": 2417009.05,
		"hash": "de60ec73715f19d90a59cee558edacf8abb69ec001275bbba088eb33252ae4c2"
	},
	{
		"id": "fe2182cb2feb",
		"ts": "2026-12-21T23:25:50.082Z",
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
		"liquidityUsd": 297598.58,
		"hash": "fe2182cb2febb287ce5fef77281292aa69cdc5a33f298a93d51c54142291aceb"
	},
	{
		"id": "875de4496525",
		"ts": "2026-12-21T23:25:50.329Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 662725.63,
		"hash": "875de4496525e2eae75ac25a7d76792e68ead5f17592e750a1920b537e9ec1f4"
	},
	{
		"id": "668164462121",
		"ts": "2026-12-21T23:25:50.584Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4386132.86,
		"hash": "6681644621213c10a32be3cf66a04cd46b1ab3762b97704bbc86e2b843dc8a64"
	},
	{
		"id": "f226d5b8a62a",
		"ts": "2026-12-21T23:25:50.846Z",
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
		"liquidityUsd": 2031860.77,
		"hash": "f226d5b8a62a8c8ef6ee942a301c3d5deb1a1a5065149fd30b1370bd0078a015"
	},
	{
		"id": "a22ba31a535e",
		"ts": "2026-12-21T23:25:51.114Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 276692.61,
		"hash": "a22ba31a535e2f57a1807a5f686ba553ebe96bddddc4fded877c92a0e90dbbff"
	},
	{
		"id": "9fda24b384ce",
		"ts": "2026-12-21T23:25:51.389Z",
		"symbol": "COOL",
		"token": "0x98fBa7AdaCaC7C7cbb9E84fbBD14DB95d8029686",
		"score": 80,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.6,
		"flags": [
			"medium_liquidity",
			"volume_liquidity_anomaly"
		],
		"liquidityUsd": 26477.27,
		"hash": "9fda24b384ce7df42aa4b0d5684ad02812ae5562ea8dd3b650af0bf9fabbfacc"
	},
	{
		"id": "40f10bc79aff",
		"ts": "2026-12-21T23:25:51.649Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 692246.92,
		"hash": "40f10bc79affabc92f43fd173eb5de3a3f20d11eafae7d39bda2c2b012f626c5"
	},
	{
		"id": "2fd68e2e6c55",
		"ts": "2026-12-21T23:25:51.885Z",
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
		"liquidityUsd": 4390117.63,
		"hash": "2fd68e2e6c55e9121ef6fcd53d5e650b789c17c35590dd1e3b1f2e620aae6453"
	},
	{
		"id": "215f65f35f4b",
		"ts": "2026-12-21T23:25:52.118Z",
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
		"liquidityUsd": 7013952.65,
		"hash": "215f65f35f4bf0f2aa000d06f96de6de6b0bf71d4fa8f81bae27933609d903b1"
	},
	{
		"id": "e29bc91ed261",
		"ts": "2026-12-21T23:25:52.348Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 782833.52,
		"hash": "e29bc91ed261497491fc26660de3bfb574d9a22bd7f1c7803e84a11a664fab42"
	},
	{
		"id": "95eda8cbce9d",
		"ts": "2026-12-21T23:25:52.621Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 170128.02,
		"hash": "95eda8cbce9d8a9fa8560c6731676d33cbc3cacacfc86cec347bf88493cda8f3"
	},
	{
		"id": "353f29ec0492",
		"ts": "2026-12-21T23:25:52.854Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 233484.57,
		"hash": "353f29ec04929b85c78e61ffd5ac1422d75ab617bd928db92d05434500380158"
	},
	{
		"id": "90dc9f7c0277",
		"ts": "2026-12-21T23:25:53.123Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 656122.18,
		"hash": "90dc9f7c0277596d7eddd3359593f845d03af84a1ab26cbf6bf182361aa53987"
	},
	{
		"id": "042beaf58df9",
		"ts": "2026-12-21T23:25:53.350Z",
		"symbol": "RATTLE",
		"token": "0xE103f172387c19f515E605d4fb64dA1dBe0DCcCC",
		"score": 85,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.7,
		"flags": [
			"new_pair_under_24h",
			"security_check_unavailable"
		],
		"liquidityUsd": 64001.49,
		"hash": "042beaf58df9c5ce7bde17fd48622f1040602c6a337fb06a1a7e3ca4bb84a712"
	},
	{
		"id": "59d9e84db0b1",
		"ts": "2026-12-21T23:25:53.574Z",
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
		"liquidityUsd": 1184747.07,
		"hash": "59d9e84db0b10c9689faaa4455bcef3c9434b2c17c6b7cebd925315f356a2ecd"
	},
	{
		"id": "52be89f1380c",
		"ts": "2026-12-21T23:25:53.808Z",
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
		"liquidityUsd": 910301.25,
		"hash": "52be89f1380c10fa5360af142a95271d92179bea85f491d988685adbea1f61db"
	}
]
