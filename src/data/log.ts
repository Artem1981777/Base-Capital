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
	"updatedAt": "2026-12-26T15:59:35.947Z",
	"tokensScored": 25177,
	"verdictsIssued": 25177,
	"safe": 21333,
	"risky": 1769,
	"likelyRug": 2075,
	"ticks": 1405
}

export const verdicts: AgentVerdict[] = [
	{
		"id": "b6cbaa87ba1d",
		"ts": "2026-12-26T15:59:30.922Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72364134.3,
		"hash": "b6cbaa87ba1dff28e1a8874c9e15f181eee1cd59403a8995de39c4c188d0eb1c"
	},
	{
		"id": "f008ab4e4a57",
		"ts": "2026-12-26T15:59:31.385Z",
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
		"liquidityUsd": 26439141.33,
		"hash": "f008ab4e4a57cc70fb3296f06fc0b85405fc08a7420e6761121b5f91d0430eae"
	},
	{
		"id": "339d5a94d484",
		"ts": "2026-12-26T15:59:31.626Z",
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
		"liquidityUsd": 283590.56,
		"hash": "339d5a94d484b557b2e4949b9faee2e5a32f8d0aaf427e01fba0f70fe58482cf"
	},
	{
		"id": "281018ab884b",
		"ts": "2026-12-26T15:59:31.893Z",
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
		"liquidityUsd": 2475373.55,
		"hash": "281018ab884b11836c6fd59fcba4bf440ac55e091170c71ad795b09a09bd94d1"
	},
	{
		"id": "544cea94ba25",
		"ts": "2026-12-26T15:59:32.143Z",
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
		"liquidityUsd": 444303.52,
		"hash": "544cea94ba254852b983de923a1ca25b752b6565de6027c983879676d0472097"
	},
	{
		"id": "01552799df67",
		"ts": "2026-12-26T15:59:32.386Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 707383.61,
		"hash": "01552799df6759986f70dca1971e6a90dc01271c8244efeab64974626ffe6e83"
	},
	{
		"id": "80c6b2eae110",
		"ts": "2026-12-26T15:59:32.652Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4613989.64,
		"hash": "80c6b2eae1102e7fd2d023fe2d6b1e22f31f43ede1a545c9d1512d9becc2a9cc"
	},
	{
		"id": "d6d94014d79a",
		"ts": "2026-12-26T15:59:32.961Z",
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
		"liquidityUsd": 2528567.7,
		"hash": "d6d94014d79af36d3e4990503d7a4296dc0830cf4cc90502ea033d80758bb3ae"
	},
	{
		"id": "e872eed4a819",
		"ts": "2026-12-26T15:59:33.244Z",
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
		"liquidityUsd": 881611.44,
		"hash": "e872eed4a819e1594804bf62da67795581c68c41843e0919c076121c57f29065"
	},
	{
		"id": "dbf28b63528a",
		"ts": "2026-12-26T15:59:33.583Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 252136.06,
		"hash": "dbf28b63528aa2725ce4bca5a002b8fb12ab1e76f73d2d5d4d57a649ddd82778"
	},
	{
		"id": "3fd0dca49705",
		"ts": "2026-12-26T15:59:33.814Z",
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
		"liquidityUsd": 7676909.89,
		"hash": "3fd0dca49705e7406a9b37403d5be073ba9fce887b8b007528fbda12ff32ac92"
	},
	{
		"id": "4540fef9df89",
		"ts": "2026-12-26T15:59:34.040Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 221114.78,
		"hash": "4540fef9df89db715378a337991f70601a2c04c74ba192d03cae4a4ab3d8663e"
	},
	{
		"id": "975a181a5dec",
		"ts": "2026-12-26T15:59:34.290Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3644533.25,
		"hash": "975a181a5dec61b599faee692f27e08f2e54befc5c2dc9be50dbc1f91dfd3243"
	},
	{
		"id": "fa585fc6cc4c",
		"ts": "2026-12-26T15:59:34.524Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2860192.05,
		"hash": "fa585fc6cc4c4f8a0acbe43d291be6cb870277f24719f220fbf3753f77704751"
	},
	{
		"id": "f29815bc193e",
		"ts": "2026-12-26T15:59:34.754Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 848823.7,
		"hash": "f29815bc193ee036e7167819dcc0d755f007f89993c4075ab723b8817ce9e658"
	},
	{
		"id": "8c8d1e2adca2",
		"ts": "2026-12-26T15:59:34.981Z",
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
		"liquidityUsd": 287054.51,
		"hash": "8c8d1e2adca2713c7f69d6fc9ace5584a3cc6f11b532e4ab1767d3d26615e41c"
	},
	{
		"id": "679e458e3132",
		"ts": "2026-12-26T15:59:35.230Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3646772.58,
		"hash": "679e458e3132637723949b1a37d7c3c9c9545118f0d1d49db593404594aab41e"
	},
	{
		"id": "526206bebec3",
		"ts": "2026-12-26T15:59:35.460Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2181448.68,
		"hash": "526206bebec36c825f2454a0ca52a2c9654cefbcd365e20edf745c26712e06a2"
	},
	{
		"id": "15ef84439860",
		"ts": "2026-12-26T15:59:35.698Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 215585.22,
		"hash": "15ef844398600471d176bd88d48918eaf8d1d0ac843a44d824fd0ace63478cd7"
	},
	{
		"id": "4d52fac08ab4",
		"ts": "2026-12-26T15:59:35.946Z",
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
		"liquidityUsd": 4613985.26,
		"hash": "4d52fac08ab41aada3c8548b11df38c0d49dec66d94a1d6eea16e4a32d6c6ab2"
	},
	{
		"id": "5a1915d1f08f",
		"ts": "2026-12-26T09:22:29.381Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71975957.65,
		"hash": "5a1915d1f08ffb05e69d35158195aba84a38d52ef52ed31aa7fa8d822694a502"
	},
	{
		"id": "7dec4ed0cbab",
		"ts": "2026-12-26T09:22:29.658Z",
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
		"liquidityUsd": 26377869.69,
		"hash": "7dec4ed0cbab5d94e41653c092c02ca8ffb215bf1c2c84ffbfeaefc38bf06389"
	},
	{
		"id": "363135d83a6c",
		"ts": "2026-12-26T09:22:29.961Z",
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
		"liquidityUsd": 285404.09,
		"hash": "363135d83a6c9baff0674dfef4be47bf3b44951e633f27f567af9e039b9f9fd4"
	},
	{
		"id": "c1ce5ae2cd1b",
		"ts": "2026-12-26T09:22:30.216Z",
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
		"liquidityUsd": 2477333.21,
		"hash": "c1ce5ae2cd1b18cc7dba052496ee77cfecc18c8843402886b5c5bfe50cecb20e"
	},
	{
		"id": "fd2411bb37bb",
		"ts": "2026-12-26T09:22:30.637Z",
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
		"liquidityUsd": 444303.52,
		"hash": "fd2411bb37bb269d97f39bed1251ec9b93fc04c002c54e62872a4d77ac12ee34"
	},
	{
		"id": "f8134f107629",
		"ts": "2026-12-26T09:22:31.007Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 706587.26,
		"hash": "f8134f107629c19e247e563114f20d6710934231c7c52fb9195d5fb668629017"
	},
	{
		"id": "ad4833efbd63",
		"ts": "2026-12-26T09:22:31.244Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4649932.56,
		"hash": "ad4833efbd63ca7d583338659e78cd5f6d57c179c847245a743c91c362a3659f"
	},
	{
		"id": "f1471c1facf4",
		"ts": "2026-12-26T09:22:31.529Z",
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
		"liquidityUsd": 2497765.65,
		"hash": "f1471c1facf4458d6cbdc8a44ec68d021023d4a9d7b752ddc16997baaa341e3e"
	},
	{
		"id": "dce2721e9459",
		"ts": "2026-12-26T09:22:31.760Z",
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
		"liquidityUsd": 902713.28,
		"hash": "dce2721e9459ba09d5278904fff2190233b64e340e326ae9124d678a8d36c8d3"
	},
	{
		"id": "022037a5599a",
		"ts": "2026-12-26T09:22:31.995Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 228036.41,
		"hash": "022037a5599a4fb41295967d5f3cb2ac08ef9e264f2f9b022692fa7f5fa77fc4"
	},
	{
		"id": "abd78ac75661",
		"ts": "2026-12-26T09:22:32.215Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 214584.07,
		"hash": "abd78ac75661d4a22a668c2d98738036bc78439f067bedbfd7613a03ba28c073"
	},
	{
		"id": "698214f0ab81",
		"ts": "2026-12-26T09:22:32.429Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2674558.46,
		"hash": "698214f0ab81ae5b94b25994286abf7d489167670c083dc35b3f20f2514e1665"
	},
	{
		"id": "2ecf1a9c447b",
		"ts": "2026-12-26T09:22:32.668Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3550838.5,
		"hash": "2ecf1a9c447b8092e3f113eaebd67c0ee1294685f34a7993aaaf7947706ae1f2"
	},
	{
		"id": "2e06503d8019",
		"ts": "2026-12-26T09:22:32.888Z",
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
		"liquidityUsd": 7635704.62,
		"hash": "2e06503d80190da3a3c7edd9db48d1db8ce519d9d59ed4780a39ff39730923aa"
	},
	{
		"id": "e0e8294d30bb",
		"ts": "2026-12-26T09:22:33.110Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2174448.68,
		"hash": "e0e8294d30bb92ea30ddc1786277b43cc2233a20946931a0366023ffa9ec36ab"
	},
	{
		"id": "8c4bf3f920d6",
		"ts": "2026-12-26T09:22:33.390Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 700532.16,
		"hash": "8c4bf3f920d666d6b4f28cc8e2116ba7d7c862e6aea8d326143864a9db9c674c"
	},
	{
		"id": "5b097b098da4",
		"ts": "2026-12-26T09:22:33.701Z",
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
		"liquidityUsd": 4650152.83,
		"hash": "5b097b098da4e28d2d338fdbf08b449c5cb859850488588a5cb52dddcfd6bf03"
	},
	{
		"id": "fda23c771f42",
		"ts": "2026-12-26T09:22:34.154Z",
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
		"liquidityUsd": 121512.69,
		"hash": "fda23c771f42539f64192d6e7dd7855c3f59cf5a005f901c2d3e011cd58200ca"
	},
	{
		"id": "c7a967d4995c",
		"ts": "2026-12-26T09:22:34.507Z",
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
		"liquidityUsd": 37954.58,
		"hash": "c7a967d4995c4ee5472066456e29512df6c46c3c2d9f1aa19bd763aef0d6e272"
	},
	{
		"id": "02e1605daaac",
		"ts": "2026-12-26T09:22:34.725Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 244725.52,
		"hash": "02e1605daaac20b1972acbb2d69d7b53e6f92ef2467feebfbdcc06aeacf95f70"
	},
	{
		"id": "80e6a65cb324",
		"ts": "2026-12-26T02:43:44.923Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72553226.46,
		"hash": "80e6a65cb3244bf7ca1147da88e4ce67d2149841c2329ac0a001ce1e63a86b18"
	},
	{
		"id": "b02cc6a9faac",
		"ts": "2026-12-26T02:43:45.161Z",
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
		"liquidityUsd": 26733988.43,
		"hash": "b02cc6a9faac456f1404a71c1e7cd63c2ca47b720aa45362ca1e67d09b2da896"
	},
	{
		"id": "506be9f32e61",
		"ts": "2026-12-26T02:43:45.400Z",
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
		"liquidityUsd": 287699.4,
		"hash": "506be9f32e611dbfde15e532ea9f27f4e4d9a403bf390dba98d2ecd6749c0367"
	},
	{
		"id": "1189434db63d",
		"ts": "2026-12-26T02:43:45.628Z",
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
		"liquidityUsd": 2499725.14,
		"hash": "1189434db63d5c02c87369c2e43dc8c2c587c28e958f5b24e6addd74ae9e4822"
	},
	{
		"id": "ccb10398e6d9",
		"ts": "2026-12-26T02:43:45.889Z",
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
		"liquidityUsd": 444303.52,
		"hash": "ccb10398e6d99c9a17d77bdc4699005c3e989db8a409ed17ed1de2e419474c4c"
	},
	{
		"id": "13bf5ad8bca1",
		"ts": "2026-12-26T02:43:46.158Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 714511.22,
		"hash": "13bf5ad8bca12e649518465bfc28612f50f8acc9efac1fe328390937a0d65172"
	},
	{
		"id": "98db04caddba",
		"ts": "2026-12-26T02:43:46.367Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4689728.56,
		"hash": "98db04caddbab2f129a9c3ef668fdb6f86ddbbd16975d712e206fbf6a3e62c83"
	},
	{
		"id": "9ef60f2affde",
		"ts": "2026-12-26T02:43:46.563Z",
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
		"liquidityUsd": 2539422.31,
		"hash": "9ef60f2affdef034bad605b28ac100a7098469851a6bb691de3286722fe72c5a"
	},
	{
		"id": "f5e134a1fc0c",
		"ts": "2026-12-26T02:43:46.767Z",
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
		"liquidityUsd": 914421.1,
		"hash": "f5e134a1fc0ca110a477ed690a0b58b49e2388a42884bd7e40f2ffa6c21a244c"
	},
	{
		"id": "a091f2827cc9",
		"ts": "2026-12-26T02:43:46.989Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 210736.12,
		"hash": "a091f2827cc92ede801da7ca72d15e48a08ce925f9b5a22a5798ea49c8ba8a49"
	},
	{
		"id": "38c7cc4a16ed",
		"ts": "2026-12-26T02:43:47.195Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 213350.99,
		"hash": "38c7cc4a16edbd5dd20c63b6cc0f5f711f143d66cdddb7c2c3718daf82e858fd"
	},
	{
		"id": "a61092401c55",
		"ts": "2026-12-26T02:43:47.419Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 5655932.7,
		"hash": "a61092401c552d1722d94a7376e647a1438b712e456ddcb2c012018f969e9116"
	},
	{
		"id": "0381c554fb2c",
		"ts": "2026-12-26T02:43:47.694Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3419630.74,
		"hash": "0381c554fb2ca5c3ad50eb7f0120bded1eb011ff0c3d11063688aebf9fd2cb8f"
	},
	{
		"id": "76fb8b9b18eb",
		"ts": "2026-12-26T02:43:47.914Z",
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
		"liquidityUsd": 7645928.87,
		"hash": "76fb8b9b18ebec942c92442029cbfe18c05443c6f053fa3cef7e93b5770c3b72"
	},
	{
		"id": "abc5e49a3367",
		"ts": "2026-12-26T02:43:48.114Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2210960.02,
		"hash": "abc5e49a33678db88c058873af46c74e2d46b76a6852c8309f0023beabb83c32"
	},
	{
		"id": "effa7f87a181",
		"ts": "2026-12-26T02:43:48.340Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 712750.81,
		"hash": "effa7f87a181495047a0b7fed508d44dc740b1de56872c4c3618df03c8034068"
	},
	{
		"id": "f0ad64127767",
		"ts": "2026-12-26T02:43:48.532Z",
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
		"liquidityUsd": 9789810703.64,
		"hash": "f0ad641277677c4a296d39fe9485dbdc236e28ad419439ef23506aa3555ec23d"
	},
	{
		"id": "f787f2e20318",
		"ts": "2026-12-26T02:43:48.753Z",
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
		"liquidityUsd": 127854.91,
		"hash": "f787f2e20318865d73f808356cbbc43c216c9cefbe7ac026d99e8cbd9409eea8"
	},
	{
		"id": "005bd013d14c",
		"ts": "2026-12-26T02:43:48.951Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2981365.87,
		"hash": "005bd013d14ceee7c493bb91ba7d596cc942711ba0d962e38d7daac5dacc0aa7"
	},
	{
		"id": "4c24a7c1c24c",
		"ts": "2026-12-25T22:26:21.250Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72049557.5,
		"hash": "4c24a7c1c24ce07c2c6f36bea3ac30cf33f9df00a4ab76d984e0cbf2df9289bc"
	},
	{
		"id": "1377aafa32b8",
		"ts": "2026-12-25T22:26:22.296Z",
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
		"liquidityUsd": 26807387.62,
		"hash": "1377aafa32b8b314f2968d3a4df2436cf824b55f83a8c1545b668b366f0c5ebc"
	},
	{
		"id": "03a4c5eb7a2b",
		"ts": "2026-12-25T22:26:23.324Z",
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
		"liquidityUsd": 289662.62,
		"hash": "03a4c5eb7a2b7d0b4ad33dd55d284b175e5c381e1b8963df3488b11766bb4977"
	},
	{
		"id": "3e77d0cca70b",
		"ts": "2026-12-25T22:26:24.387Z",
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
		"liquidityUsd": 2498044.38,
		"hash": "3e77d0cca70b2274cb8a2d2a92c20cbf2f681887ea190a58e04764f421cc9601"
	},
	{
		"id": "30eaf6766edf",
		"ts": "2026-12-25T22:26:24.634Z",
		"symbol": "VIRTUAL",
		"token": "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b",
		"score": 37,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.26,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 444303.52,
		"hash": "30eaf6766edfc502d8eab15dd3b2202492bf0f4438d60f5b94d1df92fcaa5bad"
	},
	{
		"id": "6c8f5e3060a5",
		"ts": "2026-12-25T22:26:24.896Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 710449.97,
		"hash": "6c8f5e3060a537f74d2ed20d4b946f6a476f895f6122460af7b536c4133e6fa7"
	},
	{
		"id": "6db8d4c5507e",
		"ts": "2026-12-25T22:26:25.138Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4639158.06,
		"hash": "6db8d4c5507e4d4c0464f99e218d797a0d121bdb679c7346f53c68a83d77e162"
	},
	{
		"id": "7058b9b5cc99",
		"ts": "2026-12-25T22:26:25.381Z",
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
		"liquidityUsd": 2530419.32,
		"hash": "7058b9b5cc991e5f502320ae39f3323e128df1a8c36996668ff120438d6c985b"
	},
	{
		"id": "ce3929bf54f9",
		"ts": "2026-12-25T22:26:25.663Z",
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
		"liquidityUsd": 904554.77,
		"hash": "ce3929bf54f920724cf542581ab8052484f5178a885802ca4377d531b40460d1"
	},
	{
		"id": "4ce77ef3db42",
		"ts": "2026-12-25T22:26:25.912Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 222064.37,
		"hash": "4ce77ef3db426ad24f32778948c7753cb29efbde4bd2d80d2a218a19bae6cfe1"
	},
	{
		"id": "e418900662de",
		"ts": "2026-12-25T22:26:26.134Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 214911.37,
		"hash": "e418900662ded7b4a029a47dd3472550b2350b32ebc2eb8253c819872e53f215"
	},
	{
		"id": "5d7a39f5bd9a",
		"ts": "2026-12-25T22:26:26.379Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 5547509.24,
		"hash": "5d7a39f5bd9a7630fe577b4f92a45b09604def584d4e98d76612b74adaa0ca90"
	},
	{
		"id": "8a932a27955b",
		"ts": "2026-12-25T22:26:26.601Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3482335.94,
		"hash": "8a932a27955bb17595f319c7d38833ff26d501c3fbbafd5b650b6f6336e1c5a1"
	},
	{
		"id": "36cf4f3755cd",
		"ts": "2026-12-25T22:26:26.820Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 719071.91,
		"hash": "36cf4f3755cd60cc2c2023677c964c8b0cf85b04e5fdf67e0f1cc7faf1a08611"
	},
	{
		"id": "8cd0e3111450",
		"ts": "2026-12-25T22:26:27.070Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2227096.4,
		"hash": "8cd0e3111450080aa83b7e9e3ec50826aba8f9e2244bed58188113e0764a1157"
	},
	{
		"id": "34022cf5a908",
		"ts": "2026-12-25T22:26:27.288Z",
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
		"liquidityUsd": 7709435.65,
		"hash": "34022cf5a9082124133bacc22a8a5d540b338785fa9f91e4b71195ad62fae30b"
	},
	{
		"id": "76a940e07af3",
		"ts": "2026-12-25T22:26:27.549Z",
		"symbol": "NVDAc",
		"token": "0xb20000000000000000000078ee7ce2fE4908108C",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 9789810703.64,
		"hash": "76a940e07af34d59494ca0f631772c02ac4160ae10b61a631da1e8b3271b261b"
	},
	{
		"id": "13c615d135e0",
		"ts": "2026-12-25T22:26:27.769Z",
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
		"liquidityUsd": 37582.81,
		"hash": "13c615d135e09482a8c568dba74b9c7b0034d22930dbe639836b22acfbaab888"
	},
	{
		"id": "1dcf9cd8c3f7",
		"ts": "2026-12-25T22:26:27.994Z",
		"symbol": "B3",
		"token": "0xB3B32F9f8827D4634fE7d973Fa1034Ec9fdDB3B3",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 446196.9,
		"hash": "1dcf9cd8c3f7a9caf41bd26e3cefc655a095fd2ed752386b9e7daa4423e9e836"
	},
	{
		"id": "3b8ba5e48684",
		"ts": "2026-12-25T17:00:49.152Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71879795.81,
		"hash": "3b8ba5e48684ccb33c23c275544262e7c8bae22c1a040f8a58139920bd293500"
	},
	{
		"id": "c8cfa984148b",
		"ts": "2026-12-25T17:00:49.465Z",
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
		"liquidityUsd": 26487446.53,
		"hash": "c8cfa984148b3979e51d9da11450d0c61419c9fd4ac7bf262dad23e8cd1be28a"
	},
	{
		"id": "bc3039612b3a",
		"ts": "2026-12-25T17:00:49.676Z",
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
		"liquidityUsd": 288362.47,
		"hash": "bc3039612b3abb1c0bcfe842466a552ff48d08c22ccd3ba16186882f695d8351"
	},
	{
		"id": "ff0714bf5cef",
		"ts": "2026-12-25T17:00:49.913Z",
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
		"liquidityUsd": 2469788.24,
		"hash": "ff0714bf5cef64a76bf5b4b895625bed635b25c6894ba1f29d395fbb0ea469bc"
	},
	{
		"id": "ff487869d582",
		"ts": "2026-12-25T17:00:50.155Z",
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
		"liquidityUsd": 317311.74,
		"hash": "ff487869d5825fae951e55b1866930e4d51bc66626b8f01f1021f80207c82555"
	},
	{
		"id": "dac6dd172d88",
		"ts": "2026-12-25T17:00:50.374Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 711001.34,
		"hash": "dac6dd172d88cef467883fe49b006f4f12c99ec48fde31d088d48cc747f22b21"
	},
	{
		"id": "8b7b756bcd92",
		"ts": "2026-12-25T17:00:50.696Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4521928.06,
		"hash": "8b7b756bcd92989e08ed3ef514d1962a2b578a57d3c280d6127ab87e40f6d2ea"
	},
	{
		"id": "35773711c944",
		"ts": "2026-12-25T17:00:50.941Z",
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
		"liquidityUsd": 2470648.46,
		"hash": "35773711c9444f97b5373d0b20a72a184d4e79919abc9b754be28a3fbfa4af46"
	},
	{
		"id": "9e197d29ef0f",
		"ts": "2026-12-25T17:00:51.146Z",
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
		"liquidityUsd": 9789810703.64,
		"hash": "9e197d29ef0ffa6872e12735d8c72fb3bc896a8f9ac1f93faf74c191b78f2895"
	},
	{
		"id": "d44c136ae20a",
		"ts": "2026-12-25T17:00:51.362Z",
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
		"liquidityUsd": 898099.45,
		"hash": "d44c136ae20a7e88cb6deba420776a499c4d2fdb6127cce155ff9a9b7a6f7733"
	},
	{
		"id": "9136aa40f539",
		"ts": "2026-12-25T17:00:51.572Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2208017.65,
		"hash": "9136aa40f5398f47cf14b9fe7c72a2a3b46d48c57de2869c248e32314e066e9c"
	},
	{
		"id": "b3e102620ed0",
		"ts": "2026-12-25T17:00:51.777Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 217969.24,
		"hash": "b3e102620ed023e5c34ad53441c017cf5a68b9320ebe4fad43b3485682390956"
	},
	{
		"id": "dfae7d29fbe9",
		"ts": "2026-12-25T17:00:52.009Z",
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
		"liquidityUsd": 1072607.39,
		"hash": "dfae7d29fbe931d50dc46c6442ee9a501ebd8eec4e84db7cf5ec6f37bc4fdae0"
	},
	{
		"id": "26084c7e6dce",
		"ts": "2026-12-25T17:00:52.267Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 6064402.96,
		"hash": "26084c7e6dce8d2331e718f24cffa6e96e4a5cafaaf2ec4c34a09ed81b0fc963"
	},
	{
		"id": "5685bd45aa3e",
		"ts": "2026-12-25T17:00:52.520Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 710488.43,
		"hash": "5685bd45aa3e41c977bf9d20b241074d2bf975f23088011448c39adfbd4c21c3"
	},
	{
		"id": "ddea614d47d4",
		"ts": "2026-12-25T17:00:52.744Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3537183.96,
		"hash": "ddea614d47d4e0a5f6038657641244dcdefee4c9505bceb22414ae2aa9b91127"
	},
	{
		"id": "68c19c9128f1",
		"ts": "2026-12-25T17:00:52.983Z",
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
		"liquidityUsd": 7602623.38,
		"hash": "68c19c9128f119a69e8749e5f1be17fc9269b3e68dda43f06376e8ffd29bad7a"
	},
	{
		"id": "31a18195c81e",
		"ts": "2026-12-25T17:00:53.204Z",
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
		"liquidityUsd": 37705.25,
		"hash": "31a18195c81eb8033242e6c6ff5180828289419af13e502fdd72267728ae4a4a"
	},
	{
		"id": "bca96047f442",
		"ts": "2026-12-25T17:00:53.418Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 881261.47,
		"hash": "bca96047f44246e3921bed431ab1af65a3a3ecace4b65b678b7195109b739fd4"
	},
	{
		"id": "9071de64f658",
		"ts": "2026-12-25T09:50:40.736Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72897628.48,
		"hash": "9071de64f658a19e7b7286144fa1bad6e20f59252422015cf76e521f264c0b48"
	},
	{
		"id": "eb6feff5f8ed",
		"ts": "2026-12-25T09:50:40.982Z",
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
		"liquidityUsd": 26826087.47,
		"hash": "eb6feff5f8edfa01838c5d2e1d337a96a93ca036814a2f3e1d7ba5683bdd43b4"
	},
	{
		"id": "66418314abb7",
		"ts": "2026-12-25T09:50:41.253Z",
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
		"liquidityUsd": 287898.96,
		"hash": "66418314abb7232c50c81521464b37e3ce3ae773431bcca738e95cb204079af4"
	},
	{
		"id": "954ced845bf6",
		"ts": "2026-12-25T09:50:41.489Z",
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
		"liquidityUsd": 2493988.89,
		"hash": "954ced845bf682f83e73ec0a48f7f65fd54b72d13395052cd992bdde558d8527"
	},
	{
		"id": "f84e2a5cabb5",
		"ts": "2026-12-25T09:50:41.760Z",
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
		"liquidityUsd": 325272.75,
		"hash": "f84e2a5cabb53860f5b1843ad144b26ff1567cd165c3eadbadf19465481b308d"
	},
	{
		"id": "cf9a4ea05281",
		"ts": "2026-12-25T09:50:41.995Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 725689.15,
		"hash": "cf9a4ea052810e2fc41e90d8011ec6a52882172689742d859415d5f1ba0ff936"
	},
	{
		"id": "25d89f9883c5",
		"ts": "2026-12-25T09:50:42.263Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4612221.2,
		"hash": "25d89f9883c580097b6d578e73a15a6f027da24b47cca6227c1a38b370df5fad"
	},
	{
		"id": "638b64293d5b",
		"ts": "2026-12-25T09:50:42.499Z",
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
		"liquidityUsd": 2435366.93,
		"hash": "638b64293d5b167860d0838368c1d788f3107e8ecc8e33a19bddd18dd950fcd8"
	},
	{
		"id": "f48dd30323e5",
		"ts": "2026-12-25T09:50:42.765Z",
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
		"liquidityUsd": 9789810703.64,
		"hash": "f48dd30323e57ef6f283b7f7c09411de96314c3e4a11c394c0356d9c091aaaea"
	},
	{
		"id": "62bdd707297c",
		"ts": "2026-12-25T09:50:43.005Z",
		"symbol": "VELVET",
		"token": "0xbF927b841994731C573BDF09ceB0c6B0Aa887cDd",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 1059353.88,
		"hash": "62bdd707297c26ef1666073561e6fecb2c62f75b663ef03f5efea960406673be"
	},
	{
		"id": "44a2441b8998",
		"ts": "2026-12-25T09:50:43.264Z",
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
		"liquidityUsd": 892676.12,
		"hash": "44a2441b8998480b44a96caabcee0f62a7c9abed468b6460015809f6bbfb778f"
	},
	{
		"id": "72d04b3d08cf",
		"ts": "2026-12-25T09:50:43.505Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3654140.89,
		"hash": "72d04b3d08cf16ea30f5e8b866d2ee4a86bccc88d786946ba8be885aee34ca77"
	},
	{
		"id": "c369155cd964",
		"ts": "2026-12-25T09:50:43.769Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2238979.43,
		"hash": "c369155cd964895634c7a2de86e867e5d7f52fe746a1a28c880d59beec676598"
	},
	{
		"id": "ceb9cbc7073f",
		"ts": "2026-12-25T09:50:43.995Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 890576.65,
		"hash": "ceb9cbc7073f9e99a182d46de623cf3ab069aeb11ba96e276631d1091cd4a813"
	},
	{
		"id": "d444230c5daa",
		"ts": "2026-12-25T09:50:44.248Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 6797830.8,
		"hash": "d444230c5daa4ebc5126fa9001efa134e91a388c60f367cfcea8bba84d22fbee"
	},
	{
		"id": "ddcc8e67fcde",
		"ts": "2026-12-25T09:50:44.469Z",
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
		"liquidityUsd": 41603.8,
		"hash": "ddcc8e67fcded77484f8d49ca99b3045f0e3b9c723831c6b70789be4c60e1fa7"
	},
	{
		"id": "d4dc5b9904ec",
		"ts": "2026-12-25T09:50:44.723Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 722581.65,
		"hash": "d4dc5b9904ecf6863d1e1b83affe3ff1867d34a7007821787ea8c166c4a14d19"
	},
	{
		"id": "d868ab2a853d",
		"ts": "2026-12-25T09:50:44.943Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 259297.38,
		"hash": "d868ab2a853de8c03583a30f5e7b3325a3e9aa353bdfa0fd01b0234b300de254"
	},
	{
		"id": "a636827a4434",
		"ts": "2026-12-25T09:50:45.211Z",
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
		"liquidityUsd": 7721011.84,
		"hash": "a636827a443409584eeb0a07e96cfb9657822d3d919c4299b2e810cac30bd18a"
	},
	{
		"id": "c8be4c4412dc",
		"ts": "2026-12-25T09:50:45.431Z",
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
		"liquidityUsd": 259481.52,
		"hash": "c8be4c4412dc1c4f63e1d2eb7bcd62688d9d6b64a0df4d874de28005e362630b"
	},
	{
		"id": "16c9a26e417c",
		"ts": "2026-12-25T02:07:38.917Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 73111720.8,
		"hash": "16c9a26e417cf66cbb39bdaa295e0d5fd664c4323ad8b925c21360379a6f7e4f"
	},
	{
		"id": "a91ba7cbc0cc",
		"ts": "2026-12-25T02:07:39.173Z",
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
		"liquidityUsd": 26309575.32,
		"hash": "a91ba7cbc0cc620c0f63d9cdc315a3ca4fb6e30b07690ab89b5237d31f46f5a1"
	},
	{
		"id": "e9de7946d1ca",
		"ts": "2026-12-25T02:07:39.623Z",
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
		"liquidityUsd": 286225.08,
		"hash": "e9de7946d1ca3cf1f9c87bc0753742ed49f66e2022d0444e29d27f210b034fd7"
	},
	{
		"id": "4ab9736217be",
		"ts": "2026-12-25T02:07:39.881Z",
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
		"liquidityUsd": 2475985.94,
		"hash": "4ab9736217bee2859ac98d1137535f1c4d7d1b501227a7fb69d658f33f4d5ae7"
	},
	{
		"id": "3c71da551074",
		"ts": "2026-12-25T02:07:40.128Z",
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
		"liquidityUsd": 323331.63,
		"hash": "3c71da5510742439ee53c2e222922bc095bcfa505ae1e14534943e13596a5123"
	},
	{
		"id": "029b37367db2",
		"ts": "2026-12-25T02:07:40.367Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 710837.79,
		"hash": "029b37367db23a369d78e4e88e5c84e67893144b781d7818bde4cb36632fbf9f"
	},
	{
		"id": "04b81caacb3a",
		"ts": "2026-12-25T02:07:40.606Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4547192.78,
		"hash": "04b81caacb3a35844c50a2253a32d9726a7c92fabd3486c3a730bde33963ccf1"
	},
	{
		"id": "8a7418a7cb26",
		"ts": "2026-12-25T02:07:40.877Z",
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
		"liquidityUsd": 2311009.25,
		"hash": "8a7418a7cb26e3e25fd40199e03cf9391c3ae9b97fd376a387d77b21e0d46516"
	},
	{
		"id": "c2495b75c257",
		"ts": "2026-12-25T02:07:41.138Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"mintable",
			"high_holder_concentration"
		],
		"liquidityUsd": 3563579.6,
		"hash": "c2495b75c2570d4f7ca8cfdf26f4b985d99e675658ef5ea6a33eae8045ad4384"
	},
	{
		"id": "185da4a27c03",
		"ts": "2026-12-25T02:07:41.377Z",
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
		"liquidityUsd": 918992.43,
		"hash": "185da4a27c0340b81a3ade1567f99fe94d4f5b73d5d99a86872f19a8a5814405"
	},
	{
		"id": "ef9ae1dabdc3",
		"ts": "2026-12-25T02:07:41.613Z",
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
		"liquidityUsd": 4547192.78,
		"hash": "ef9ae1dabdc3e6b162afa51c38cbedb53b20fe350cf8ec7a5c7ba63a8dde1142"
	},
	{
		"id": "0530effaeb2e",
		"ts": "2026-12-25T02:07:41.840Z",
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
		"liquidityUsd": 1069107.6,
		"hash": "0530effaeb2e833e192587e381dbfdc689822e2908546aa3ab89073a3ec54b8d"
	},
	{
		"id": "6a9234f08427",
		"ts": "2026-12-25T02:07:42.066Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2210894.04,
		"hash": "6a9234f084273a20c8226e6fb474134537a758d059ad91a02a9dd0c9085d8abd"
	},
	{
		"id": "31e819aabb44",
		"ts": "2026-12-25T02:07:42.291Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 872773.01,
		"hash": "31e819aabb443b1998aa3d86a81a5ad7a4134d8b480beba8f68fdc3ded8d14eb"
	},
	{
		"id": "9ef25c9385ac",
		"ts": "2026-12-25T02:07:42.515Z",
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
		"liquidityUsd": 41740.77,
		"hash": "9ef25c9385ac3b10d7c25f943f05f32d81ece2af8f9f7cd53ed7450775400232"
	},
	{
		"id": "4bb53deba5ab",
		"ts": "2026-12-25T02:07:42.743Z",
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
		"liquidityUsd": 7725806.34,
		"hash": "4bb53deba5ab49ba5dbf024d8f8c28d72ef33b2f08593864e789353f9dc3e34d"
	},
	{
		"id": "3a8d325c86d1",
		"ts": "2026-12-25T02:07:42.958Z",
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
		"liquidityUsd": 147482.79,
		"hash": "3a8d325c86d16f7ed903c56e3011889387dbb64a6801a12101386389789fdde9"
	},
	{
		"id": "432d6c54cc27",
		"ts": "2026-12-25T02:07:43.190Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3347289.57,
		"hash": "432d6c54cc279d874b47add677fbdb805dcc1eef615944508d557351532e910b"
	},
	{
		"id": "6e78111af0f9",
		"ts": "2026-12-25T02:07:43.411Z",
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
		"liquidityUsd": 264155.42,
		"hash": "6e78111af0f98eb1f0083e41975226b85f7a85a4bd255c242f54b9f46f2e3b90"
	},
	{
		"id": "1698f85161b3",
		"ts": "2026-12-25T02:07:43.633Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 257079.43,
		"hash": "1698f85161b33040a890317d00b9e88f02f5127ea51206f0cb433be334e7832e"
	},
	{
		"id": "e666cecec4db",
		"ts": "2026-12-24T21:48:32.345Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72351633.88,
		"hash": "e666cecec4dbe6c2f1dabe195125e057546c3b46f5fa09d9185006e521523311"
	},
	{
		"id": "54f3986fde4f",
		"ts": "2026-12-24T21:48:32.575Z",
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
		"liquidityUsd": 24774163.82,
		"hash": "54f3986fde4f1ab20df51fa186252174482102625a66491c9a4059420c4a7d96"
	},
	{
		"id": "92c68645f8c0",
		"ts": "2026-12-24T21:48:32.821Z",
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
		"liquidityUsd": 286374.41,
		"hash": "92c68645f8c0c884e88a6e7edd9a5b6738ed9a270a3e18c7a87dfdbe4340e054"
	},
	{
		"id": "dd3152aded59",
		"ts": "2026-12-24T21:48:33.105Z",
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
		"liquidityUsd": 2422326.89,
		"hash": "dd3152aded599b556e180fd73aa3634aae40d56331c5d2cb5aeaed82f5b21c02"
	},
	{
		"id": "7a5b5bcdae8a",
		"ts": "2026-12-24T21:48:33.325Z",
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
		"liquidityUsd": 318522.79,
		"hash": "7a5b5bcdae8a9a7fb70fcef32c8b671fef05120f879ace8988ba554aab721995"
	},
	{
		"id": "f876beebabe7",
		"ts": "2026-12-24T21:48:33.544Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 699172.79,
		"hash": "f876beebabe70f71da97c3329fe7c5594e4641dc44fc6abb3f5f46dcfb318e5d"
	},
	{
		"id": "1ec9920e1de2",
		"ts": "2026-12-24T21:48:33.744Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4497133.38,
		"hash": "1ec9920e1de2e26582e752374aaf57f24f2812667fa68f5773b5857ec979b19a"
	},
	{
		"id": "10c38ea0a307",
		"ts": "2026-12-24T21:48:34.056Z",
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
		"liquidityUsd": 2377118.21,
		"hash": "10c38ea0a3073e26b1da3efaa09ee9a5d219212579243137ea2c95d99bce0284"
	},
	{
		"id": "225055524248",
		"ts": "2026-12-24T21:48:34.248Z",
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
		"liquidityUsd": 927744.97,
		"hash": "225055524248e1962f12ceadddc8dd6d567d7285fe3e52012cb43ba9f874c27e"
	},
	{
		"id": "69877eb5dcfe",
		"ts": "2026-12-24T21:48:34.469Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"mintable",
			"high_holder_concentration"
		],
		"liquidityUsd": 3484757.82,
		"hash": "69877eb5dcfe4a3bdde30624ee1fd4d5a0e33791bf244624f45d878b76480687"
	},
	{
		"id": "cbb94801375d",
		"ts": "2026-12-24T21:48:34.676Z",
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
		"liquidityUsd": 7631215.91,
		"hash": "cbb94801375d455f438c97a19b8e7352698278d461225230895efa909f6d27b4"
	},
	{
		"id": "9bd359239a2b",
		"ts": "2026-12-24T21:48:34.928Z",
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
		"liquidityUsd": 266014.52,
		"hash": "9bd359239a2b2c1cc279d25e86115a77d283312c1dbd3d5825b25e0a00415fae"
	},
	{
		"id": "f00d3b1acc97",
		"ts": "2026-12-24T21:48:35.153Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2186386.16,
		"hash": "f00d3b1acc975098e5a8f82cfd58d98b4457cf8edb0502b3f3f9b7136793e572"
	},
	{
		"id": "f44cb9fdcba8",
		"ts": "2026-12-24T21:48:35.363Z",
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
		"liquidityUsd": 4497133.38,
		"hash": "f44cb9fdcba8af82679e2eecde142097a38d7729aeb91c8fa4039fcdb4e87053"
	},
	{
		"id": "6d4bfff5e0ed",
		"ts": "2026-12-24T21:48:35.554Z",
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
		"liquidityUsd": 149497.23,
		"hash": "6d4bfff5e0ed6c3ec7a5840b1149b450540f8ded8edbd4506a28834a2ffa2e3c"
	},
	{
		"id": "23ae23e8816f",
		"ts": "2026-12-24T21:48:35.761Z",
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
		"liquidityUsd": 46617.86,
		"hash": "23ae23e8816f960ab7c14e508a1e8d5f2534c1e6c52d1154f29141a507ac4599"
	},
	{
		"id": "26739f54ce73",
		"ts": "2026-12-24T21:48:36.005Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 863980.95,
		"hash": "26739f54ce73797eb2dca36fe8541a75af289c5e4862fec954968f53d0cf7fde"
	},
	{
		"id": "fa99ff329796",
		"ts": "2026-12-24T21:48:36.250Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 6113436.66,
		"hash": "fa99ff3297967b11b69447ef40a3450e5d643b285baae02675941233264e63e0"
	},
	{
		"id": "0ae44231f503",
		"ts": "2026-12-24T21:48:36.486Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 272157.4,
		"hash": "0ae44231f5031ae0c6ae842a142dbb85ddcf200915a7045652afd9101fe75dda"
	},
	{
		"id": "eb07c6fbea24",
		"ts": "2026-12-24T21:48:36.795Z",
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
		"liquidityUsd": 1218656.63,
		"hash": "eb07c6fbea2446264fa176c492c92f4aab3d445f9dd7cabbb7321440caf72804"
	},
	{
		"id": "f2115ece3dbb",
		"ts": "2026-12-24T16:06:23.884Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 73071720.85,
		"hash": "f2115ece3dbb647f73aeebe3176bf394cc99e97bdf03d72cc8c08da23948c388"
	},
	{
		"id": "bb301df3f986",
		"ts": "2026-12-24T16:06:24.548Z",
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
		"liquidityUsd": 25329978.13,
		"hash": "bb301df3f9869e4aaaa13cd9acc679d35e4968d76b99d99ba74575689066db93"
	},
	{
		"id": "c3f87c37d1a1",
		"ts": "2026-12-24T16:06:25.043Z",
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
		"liquidityUsd": 289211.44,
		"hash": "c3f87c37d1a151a823523239194afa39eb686d247639a304d53cfb18127f9675"
	},
	{
		"id": "26237b911037",
		"ts": "2026-12-24T16:06:25.523Z",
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
		"liquidityUsd": 2436306.8,
		"hash": "26237b911037e189540e1bddc6a401728bb0e61c6750b3144fe76bdcb367cff1"
	},
	{
		"id": "ff9728844c26",
		"ts": "2026-12-24T16:06:25.780Z",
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
		"liquidityUsd": 322771.37,
		"hash": "ff9728844c2695cef31749744757928ac4ac4a01ab8b9daa723df433d9b8f5b8"
	},
	{
		"id": "91a164fbcaa8",
		"ts": "2026-12-24T16:06:26.028Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 714360.82,
		"hash": "91a164fbcaa810be23a15258432b628c6c5a2940ec96edafb1bbc5ddf4811ff6"
	},
	{
		"id": "f849f3e431b0",
		"ts": "2026-12-24T16:06:26.458Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 3395572.6,
		"hash": "f849f3e431b0d634305b9f7b6967b3c697cf2318f0343f375c6fb2bf92b2ab9c"
	},
	{
		"id": "702ac25330d4",
		"ts": "2026-12-24T16:06:26.784Z",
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
		"liquidityUsd": 2486558.99,
		"hash": "702ac25330d416cb739d6eaecf2d32059ed64d993f0b22a11e35b584682b8a3c"
	},
	{
		"id": "c156f5a56479",
		"ts": "2026-12-24T16:06:27.027Z",
		"symbol": "REPPO",
		"token": "0xFf8104251E7761163faC3211eF5583FB3F8583d6",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 266688.32,
		"hash": "c156f5a5647998d288e985272d4260d2432dcd2f76d056ffab4a38b7e919ac9d"
	},
	{
		"id": "237dd50e913c",
		"ts": "2026-12-24T16:06:27.272Z",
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
		"liquidityUsd": 915583.18,
		"hash": "237dd50e913cf69c38f8ac4d5262160da9ba64455aa5b5e7547f10d4d2270ec2"
	},
	{
		"id": "3b17794db547",
		"ts": "2026-12-24T16:06:27.503Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 909204.77,
		"hash": "3b17794db54737e04afc2344f2332469dcc465ba8c710de8be514cd52784e45c"
	},
	{
		"id": "3d79eba9fa79",
		"ts": "2026-12-24T16:06:28.072Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3395391.38,
		"hash": "3d79eba9fa790aa19a6ccc3a5b33e3b1472c01a74d53f8d5f2eaac63ed278f75"
	},
	{
		"id": "1827fb4f2cd1",
		"ts": "2026-12-24T16:06:28.301Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2252672.32,
		"hash": "1827fb4f2cd1f2f9d1aa3881fcb082f344bff36b17090ec238e2a7fb361c9c2a"
	},
	{
		"id": "3e2fc256f79b",
		"ts": "2026-12-24T16:06:28.528Z",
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
		"liquidityUsd": 158623.39,
		"hash": "3e2fc256f79b233cf481691b6ffa089b3a587f1056eedcd84d016675f42e1fad"
	},
	{
		"id": "cbbfc562bde8",
		"ts": "2026-12-24T16:06:28.895Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 229043.84,
		"hash": "cbbfc562bde80fda5b6cd5fed1544b3c654b0e5e38d0c0c6becbf677ca6ee4ce"
	},
	{
		"id": "fd9b9572d200",
		"ts": "2026-12-24T16:06:29.142Z",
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
		"liquidityUsd": 7720557.74,
		"hash": "fd9b9572d2009c138550f69c9593ea94923ba7166e1898361a344722c8f7d52a"
	},
	{
		"id": "1b6b72ac3022",
		"ts": "2026-12-24T16:06:29.408Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4436338.21,
		"hash": "1b6b72ac3022a61d7ff80f35ee9193a88a77ae0919ab6d4d283e61c4dc826951"
	},
	{
		"id": "d24b3e87d701",
		"ts": "2026-12-24T16:06:29.702Z",
		"symbol": "DOT",
		"token": "0x23A2847d772803f9EFC64B4277b782b06296FE51",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 357618.22,
		"hash": "d24b3e87d7018ca6d6bf1736db29f955215b85f0f982f044e47230cbd482301b"
	},
	{
		"id": "59501ebeaca7",
		"ts": "2026-12-24T16:06:29.929Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1518978.73,
		"hash": "59501ebeaca7a48be0259f876f6b4c76504764daa8b2edadcf4784311db5ef2c"
	},
	{
		"id": "f8e4253242d1",
		"ts": "2026-12-24T16:06:30.451Z",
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
		"liquidityUsd": 35373.04,
		"hash": "f8e4253242d12e1f04c626c2c7af28f63a199f457a5558f3636c9ce1b95a1876"
	},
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
	}
]
