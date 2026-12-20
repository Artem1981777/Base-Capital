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
	"updatedAt": "2026-12-20T05:52:15.811Z",
	"tokensScored": 24693,
	"verdictsIssued": 24693,
	"safe": 20927,
	"risky": 1727,
	"likelyRug": 2039,
	"ticks": 1380
}

export const verdicts: AgentVerdict[] = [
	{
		"id": "14fdbc858505",
		"ts": "2026-12-20T05:52:11.790Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71014208.92,
		"hash": "14fdbc85850578cea118a8009815e285dd9c0a70a6ef6127d81fd2b7faf7db36"
	},
	{
		"id": "479dfbad2e01",
		"ts": "2026-12-20T05:52:12.011Z",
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
		"liquidityUsd": 22270912.27,
		"hash": "479dfbad2e01bffe00e4cd94b54b9022f13742ddfe3c5290f5b5406bccf1f9f5"
	},
	{
		"id": "278969357d0f",
		"ts": "2026-12-20T05:52:12.346Z",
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
		"liquidityUsd": 294773.12,
		"hash": "278969357d0fd27c0b585dbd14530719e1487e9d44d4062c959e2e426ff38266"
	},
	{
		"id": "bbd80086b9ae",
		"ts": "2026-12-20T05:52:12.542Z",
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
		"liquidityUsd": 2526332.68,
		"hash": "bbd80086b9ae8fd40ff472c13c1d8b96482818e5962b64edaed4e995b3151f6f"
	},
	{
		"id": "a959fc0f97a1",
		"ts": "2026-12-20T05:52:12.776Z",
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
		"liquidityUsd": 309610.17,
		"hash": "a959fc0f97a15afeabab10d85acf40ab20d20fbaece4a07a01bc209af1243b2b"
	},
	{
		"id": "f28761dbddf2",
		"ts": "2026-12-20T05:52:12.978Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 699073.05,
		"hash": "f28761dbddf22e643365e18c9e8a184ce6e21eed3969aba3210d359a9db3d7f1"
	},
	{
		"id": "05533810483a",
		"ts": "2026-12-20T05:52:13.186Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4512078.09,
		"hash": "05533810483afbf3fa254ee7f0fec6c55bd53d7c9f93d5105d53373894a07ecf"
	},
	{
		"id": "9236b3b95f66",
		"ts": "2026-12-20T05:52:13.394Z",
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
		"liquidityUsd": 2136294.62,
		"hash": "9236b3b95f669a44f6da288258447d54527e9509afcf118013b0ef59961e4e85"
	},
	{
		"id": "0d288a0ecc35",
		"ts": "2026-12-20T05:52:13.594Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 811214.82,
		"hash": "0d288a0ecc35c43d7647538f7b35d613b723042a30ef880be5453a7a1a27a898"
	},
	{
		"id": "f81a9340cf15",
		"ts": "2026-12-20T05:52:13.804Z",
		"symbol": "Surplus",
		"token": "0xC52aeDec3374422d7510E294cfAa90799595CBa3",
		"score": 70,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.4,
		"flags": [
			"volume_liquidity_anomaly",
			"mintable",
			"pausable",
			"owner_not_renounced",
			"high_holder_concentration"
		],
		"liquidityUsd": 50283.18,
		"hash": "f81a9340cf1505b8b1b1332885eef796a68df9c84b498edb9871ba2225daab5f"
	},
	{
		"id": "e5720c1642b0",
		"ts": "2026-12-20T05:52:14.004Z",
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
		"liquidityUsd": 4512078.09,
		"hash": "e5720c1642b0f08ce330c9c447ac3fb4afb7e1fe2185eb214965330cf709c733"
	},
	{
		"id": "732833946d72",
		"ts": "2026-12-20T05:52:14.196Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4524657.92,
		"hash": "732833946d722eb9f9dc33cb4e024ea76b3abd74bb16cf2c1ca0adcaa2d36aea"
	},
	{
		"id": "37829db1cce1",
		"ts": "2026-12-20T05:52:14.401Z",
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
		"liquidityUsd": 279083.39,
		"hash": "37829db1cce1ca64666b837fd4feef645c1a00deb0d16c8767a7f13f47945d0b"
	},
	{
		"id": "5c2446e4df9f",
		"ts": "2026-12-20T05:52:14.615Z",
		"symbol": "MAMO",
		"token": "0x7300B37DfdfAb110d83290A29DfB31B1740219fE",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 218776.12,
		"hash": "5c2446e4df9f3a5f57569412e96c07e80e2aad2db0605c4fdd9b26695dd4a833"
	},
	{
		"id": "af4035cb9c22",
		"ts": "2026-12-20T05:52:14.817Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3045150.77,
		"hash": "af4035cb9c22b7dba687342fbee95f3667693c201f89d9ebfb39ddcb25a44a31"
	},
	{
		"id": "95e7bade4ffd",
		"ts": "2026-12-20T05:52:15.016Z",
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
		"liquidityUsd": 280529.74,
		"hash": "95e7bade4ffd75c301e2517f2aaecbe13917cda40c825032ab2a89631ea06073"
	},
	{
		"id": "3193981c84c0",
		"ts": "2026-12-20T05:52:15.239Z",
		"symbol": "OWB",
		"token": "0xEF5997c2cf2f6c138196f8A6203afc335206b3c1",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"medium_liquidity",
			"security_check_unavailable"
		],
		"liquidityUsd": 41295.63,
		"hash": "3193981c84c01987ff80f3fdfde1be9178f57f774391194bd50fbb496eadf455"
	},
	{
		"id": "b2bc9b803b78",
		"ts": "2026-12-20T05:52:15.440Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 671595.83,
		"hash": "b2bc9b803b78e2d42c45e6ac26a37992bc91e7e41e3a1051276edcddec4e2fcf"
	},
	{
		"id": "9cac53b3ff30",
		"ts": "2026-12-20T05:52:15.630Z",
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
		"liquidityUsd": 845162.22,
		"hash": "9cac53b3ff30ea2bfc3ce7af2181e8da2a6e504e7a905003e7edd1a42fe3c2d3"
	},
	{
		"id": "fb91ac64c76d",
		"ts": "2026-12-20T05:52:15.811Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 966380.76,
		"hash": "fb91ac64c76dcab403ff7fc8524321dec04631ddd32636b3e53b765c24e5fd6c"
	},
	{
		"id": "e45fa2f832c6",
		"ts": "2026-12-20T00:25:18.629Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71410498.57,
		"hash": "e45fa2f832c6aea27aa8fdee381f7cca6436c8f0eed5b6e5e7184830c81f11c5"
	},
	{
		"id": "82f25c2f869e",
		"ts": "2026-12-20T00:25:18.842Z",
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
		"liquidityUsd": 22453324.27,
		"hash": "82f25c2f869e08478fabe9e7ca607452e7baeac3afd9127e385056c2b1f68fce"
	},
	{
		"id": "f9bf8819ea6a",
		"ts": "2026-12-20T00:25:19.320Z",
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
		"liquidityUsd": 297774.19,
		"hash": "f9bf8819ea6af602e2d68a2470449998c788f1bac19f737466d8dacece0da5ba"
	},
	{
		"id": "5b3ac02fb989",
		"ts": "2026-12-20T00:25:19.526Z",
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
		"liquidityUsd": 2530350,
		"hash": "5b3ac02fb9895c214ba38e8f262b52e583a0a937ee646cb54b27cdceecf03497"
	},
	{
		"id": "3e616a39bb30",
		"ts": "2026-12-20T00:25:19.720Z",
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
		"liquidityUsd": 313511.23,
		"hash": "3e616a39bb307266d48d494b3255b56c81b9b64d0a35667cb057e38f6a387567"
	},
	{
		"id": "dd5c22b0d7e0",
		"ts": "2026-12-20T00:25:19.907Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 706610.69,
		"hash": "dd5c22b0d7e0ffc8079731e00a6f51cc35adddde2b0cc82bdfab2dae0afd36bf"
	},
	{
		"id": "e277bd233f0d",
		"ts": "2026-12-20T00:25:20.111Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4550584.34,
		"hash": "e277bd233f0d25726fda119b41fef46169132a6f7c5245a8e5117c2a05dbaa7c"
	},
	{
		"id": "a93f70e2ce79",
		"ts": "2026-12-20T00:25:20.297Z",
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
		"liquidityUsd": 2154928.83,
		"hash": "a93f70e2ce796490b214ac059cc3ebea26bbac42164d6a096459f608fb71b2dc"
	},
	{
		"id": "31ee3c3e7381",
		"ts": "2026-12-20T00:25:20.482Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 830147.48,
		"hash": "31ee3c3e738100bbef35331a3573811663a239db886ac5b7e25309c9644d1d16"
	},
	{
		"id": "09e673e2426e",
		"ts": "2026-12-20T00:25:20.795Z",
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
		"liquidityUsd": 4550584.34,
		"hash": "09e673e2426ec54d6adc1c9b7619d9634f96f570fb398660819fcde5f1fafdd0"
	},
	{
		"id": "b8c3edd5f653",
		"ts": "2026-12-20T00:25:21.001Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1880286.87,
		"hash": "b8c3edd5f653498a39592e8632959cbfdf1db4d38fe903591dfbe0a59a3257bc"
	},
	{
		"id": "78685f63ec2a",
		"ts": "2026-12-20T00:25:21.191Z",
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
		"liquidityUsd": 284907.3,
		"hash": "78685f63ec2a36e76709844c0d60df6b7fc1008ac236372147f735226a4d3c15"
	},
	{
		"id": "81c52d92b60e",
		"ts": "2026-12-20T00:25:21.394Z",
		"symbol": "MAMO",
		"token": "0x7300B37DfdfAb110d83290A29DfB31B1740219fE",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 227877.09,
		"hash": "81c52d92b60e8050dbf76c0e2ba1aa98f21988411e79374d6a44fdc930e85fae"
	},
	{
		"id": "5a979b3b35ac",
		"ts": "2026-12-20T00:25:21.599Z",
		"symbol": "Surplus",
		"token": "0xC52aeDec3374422d7510E294cfAa90799595CBa3",
		"score": 76,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.52,
		"flags": [
			"medium_liquidity",
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 49443.69,
		"hash": "5a979b3b35acbbbcd309efab88e3f6d8074d7550b693a969132743bdd50fa1b0"
	},
	{
		"id": "5f50d08eb682",
		"ts": "2026-12-20T00:25:21.821Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 680042.62,
		"hash": "5f50d08eb6823ca90dd7ac10e95f40496a32fa1109dcb1dd9db96b44e8ae9d98"
	},
	{
		"id": "a8d6d4014d62",
		"ts": "2026-12-20T00:25:22.029Z",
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
		"liquidityUsd": 287315.11,
		"hash": "a8d6d4014d62aba780fe98386964534eb5a015f456e524cc3632039cd076aa61"
	},
	{
		"id": "098031a6101a",
		"ts": "2026-12-20T00:25:22.282Z",
		"symbol": "OWB",
		"token": "0xEF5997c2cf2f6c138196f8A6203afc335206b3c1",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"medium_liquidity",
			"security_check_unavailable"
		],
		"liquidityUsd": 41478.11,
		"hash": "098031a6101a26de846dfa4fac42bc5e581f25387a51aae2408c2b57c3a3d5ba"
	},
	{
		"id": "f055280817bf",
		"ts": "2026-12-20T00:25:22.478Z",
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
		"liquidityUsd": 912906.44,
		"hash": "f055280817bf513b71ecd6e1827d6930163e59c9ce7a48c19762ceb4c3dd1a8e"
	},
	{
		"id": "bac5cd47d6e9",
		"ts": "2026-12-20T00:25:22.665Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3039688.95,
		"hash": "bac5cd47d6e945c4408eae876872e1020f96822e9619268cfe964a38891bcc69"
	},
	{
		"id": "59ce118de11c",
		"ts": "2026-12-20T00:25:22.853Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 977784.45,
		"hash": "59ce118de11cf7c2e89aecbfc7ba99a61aa03f69fa164a303d011f549ea8049b"
	},
	{
		"id": "ccaea9407055",
		"ts": "2026-12-19T21:51:40.594Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 71003957.08,
		"hash": "ccaea9407055ab85b9c4c0e18bf713ed1ab6a8ccfb318ad95f1da27d74525739"
	},
	{
		"id": "5057ec899260",
		"ts": "2026-12-19T21:51:41.024Z",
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
		"liquidityUsd": 22611477.24,
		"hash": "5057ec89926080d00907e1c8856ff9338b76629b3967af227382049f92ddf8b1"
	},
	{
		"id": "760b62ca746f",
		"ts": "2026-12-19T21:51:41.242Z",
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
		"liquidityUsd": 298984.4,
		"hash": "760b62ca746feb55e1f08356b8f7276640309883fa0fd2b25d1cbc0e0bdec94f"
	},
	{
		"id": "e3458f4d6975",
		"ts": "2026-12-19T21:51:41.510Z",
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
		"liquidityUsd": 2531691.44,
		"hash": "e3458f4d69750407f0ce964c494c2bea7eb812ff81ff3df6f3308db9c63935dd"
	},
	{
		"id": "62f2bebabbe7",
		"ts": "2026-12-19T21:51:41.715Z",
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
		"liquidityUsd": 313367.67,
		"hash": "62f2bebabbe7c255deac555092399df27561ad995d2ebf218178978d16c2dd5b"
	},
	{
		"id": "3e84bc9af633",
		"ts": "2026-12-19T21:51:41.925Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 708247.24,
		"hash": "3e84bc9af63338fbe8e279008587dae15cadab3cc3694edbcbefcc57911b110c"
	},
	{
		"id": "b2dcc2ef03de",
		"ts": "2026-12-19T21:51:42.135Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4501085.47,
		"hash": "b2dcc2ef03de2ede0daab3527fa2c10e53d8ca649afd032b9bc0e8c4c1775cfb"
	},
	{
		"id": "2825f197102d",
		"ts": "2026-12-19T21:51:42.369Z",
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
		"liquidityUsd": 2152207.07,
		"hash": "2825f197102d6c27a47091725845e1b2575d9b2b615779dae8ff8dade8d721d0"
	},
	{
		"id": "b3f787a3ff51",
		"ts": "2026-12-19T21:51:42.584Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 826835.79,
		"hash": "b3f787a3ff514cf8b681b896da4bde0d9045133b96f97f88b522e766abd1eb22"
	},
	{
		"id": "1869904b7975",
		"ts": "2026-12-19T21:51:42.822Z",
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
		"liquidityUsd": 4495933.08,
		"hash": "1869904b79755776f912a7a275ef1c2a3fa7b8d957ef3ca338df8ae6f691d80d"
	},
	{
		"id": "81b965173aa9",
		"ts": "2026-12-19T21:51:43.025Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 75,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.5,
		"flags": [
			"new_pair_under_24h",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 284403.59,
		"hash": "81b965173aa93a4f9224b6d0f13bf08b26190a457682b0e2a6d9bbf89a0d8a9e"
	},
	{
		"id": "94f6e62e06ce",
		"ts": "2026-12-19T21:51:43.249Z",
		"symbol": "MAMO",
		"token": "0x7300B37DfdfAb110d83290A29DfB31B1740219fE",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 247525.84,
		"hash": "94f6e62e06cecd8ea548a5a2e5861d336fb5a2f67d0a669e8ba2fa81a803a950"
	},
	{
		"id": "acc8b7b14c34",
		"ts": "2026-12-19T21:51:43.468Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 684541.53,
		"hash": "acc8b7b14c345e8b75c49c8bfb28f1390cde0a0cb57a8afc7dbc74030a7f7cb8"
	},
	{
		"id": "4e2098108f7b",
		"ts": "2026-12-19T21:51:43.699Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1692415.64,
		"hash": "4e2098108f7ba48885c4c7091ca8393bbfa4f68b37fafb29eafc71693662f9bd"
	},
	{
		"id": "d98e7852ef7e",
		"ts": "2026-12-19T21:51:43.910Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 996909.07,
		"hash": "d98e7852ef7ef2d3ed4510b8765774c3849f086e4c3f1749fc46038ff1495418"
	},
	{
		"id": "02f21314b25d",
		"ts": "2026-12-19T21:51:44.176Z",
		"symbol": "OWB",
		"token": "0xEF5997c2cf2f6c138196f8A6203afc335206b3c1",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"medium_liquidity",
			"security_check_unavailable"
		],
		"liquidityUsd": 42518.14,
		"hash": "02f21314b25dc7c50ca466dbc024a7d1e568d08c27a7492c1fec5c2aa61b3cdf"
	},
	{
		"id": "8a680d23c3e1",
		"ts": "2026-12-19T21:51:44.368Z",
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
		"liquidityUsd": 863528.96,
		"hash": "8a680d23c3e1e4b4e8c1f29a21e5c46dfb60cef2e582fe03c56ca5764a7d403f"
	},
	{
		"id": "20738bba9d9f",
		"ts": "2026-12-19T21:51:44.591Z",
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
		"liquidityUsd": 295656.27,
		"hash": "20738bba9d9f00a4bcf552c49d33c16c89c89a6b75f05f2da5699b8103008969"
	},
	{
		"id": "3416ee531972",
		"ts": "2026-12-19T21:51:44.785Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3026205.71,
		"hash": "3416ee53197237b210b14755a2f8c806d99a9fba2dcfa590bf7459f9adebc27b"
	},
	{
		"id": "d1078c6d8d57",
		"ts": "2026-12-19T21:51:44.991Z",
		"symbol": "MORPHO",
		"token": "0xBAa5CC21fd487B8Fcc2F632f3F4E8D37262a0842",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 651053.73,
		"hash": "d1078c6d8d577030bf0d9b881a914b6266dad066b2daca67d25696909e0e2676"
	},
	{
		"id": "d8e527bc86a9",
		"ts": "2026-12-19T18:02:58.637Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 70861582.74,
		"hash": "d8e527bc86a994fda8ebee8e4e22836df09807a67a59687ee9c826c7a82445b8"
	},
	{
		"id": "d18e9b0b242b",
		"ts": "2026-12-19T18:02:58.876Z",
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
		"liquidityUsd": 22358265,
		"hash": "d18e9b0b242be3b4a15b4fbf2566cc704ef23b6a8b960a1652d57a8806cf8bab"
	},
	{
		"id": "e9c631bdf01f",
		"ts": "2026-12-19T18:02:59.125Z",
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
		"liquidityUsd": 294469.44,
		"hash": "e9c631bdf01f27397ee34b1753b8472e80e7888ba3b25c591ffb99349219dd0d"
	},
	{
		"id": "0e1901406418",
		"ts": "2026-12-19T18:02:59.328Z",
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
		"liquidityUsd": 2476449.71,
		"hash": "0e1901406418755a7a1522be86235b8c2acf1fb514af6ec579bf9d052a69db91"
	},
	{
		"id": "67794a46ca6b",
		"ts": "2026-12-19T18:02:59.575Z",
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
		"liquidityUsd": 306578.66,
		"hash": "67794a46ca6bf06aa11fcea7b4a6ed9a85365302f25d4f5a99a16021628d83bb"
	},
	{
		"id": "679d9de72eb6",
		"ts": "2026-12-19T18:02:59.816Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 708247.24,
		"hash": "679d9de72eb68cd28165387d90bfe081ad1b75d2205288854b15acfd67bd0959"
	},
	{
		"id": "08fbf324dd2d",
		"ts": "2026-12-19T18:03:00.062Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4638717.41,
		"hash": "08fbf324dd2d3aeaba94bc5fdb6eb4dc256752eb77dd32cbdbf0be5b7db29c62"
	},
	{
		"id": "1ff5766ad31a",
		"ts": "2026-12-19T18:03:00.278Z",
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
		"liquidityUsd": 2125467.21,
		"hash": "1ff5766ad31aa013f1d9ec8e0a87f922047cfb9e2dba228292926f6bdde732fd"
	},
	{
		"id": "4f8f4ebfb9c5",
		"ts": "2026-12-19T18:03:00.523Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 800698.89,
		"hash": "4f8f4ebfb9c577e8905ac90b30b0b4db052c7b6102ebde74d3adb730754b0e43"
	},
	{
		"id": "e7ff399e8e28",
		"ts": "2026-12-19T18:03:00.956Z",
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
		"liquidityUsd": 4638717.41,
		"hash": "e7ff399e8e2836bf15bf1fcd7c2e38c84245c8197434b3e02405c59388e52ef3"
	},
	{
		"id": "4c62d9ae156c",
		"ts": "2026-12-19T18:03:01.164Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 63,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.26,
		"flags": [
			"new_pair_under_24h",
			"volume_liquidity_anomaly",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 287202.35,
		"hash": "4c62d9ae156cc53882f09fa84ce73d46933fbcfdd60cb6e02910b1e397de9779"
	},
	{
		"id": "69d441cfea95",
		"ts": "2026-12-19T18:03:01.413Z",
		"symbol": "MAMO",
		"token": "0x7300B37DfdfAb110d83290A29DfB31B1740219fE",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 237789.71,
		"hash": "69d441cfea95f8f08945d356d5e514c572d73759f0e74fae363c01581039b426"
	},
	{
		"id": "2c70afcd6d4c",
		"ts": "2026-12-19T18:03:01.613Z",
		"symbol": "ANTc",
		"token": "0xb20000000000000000000016e38FD364d271Ba28",
		"score": 16,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.68,
		"flags": [
			"volume_liquidity_anomaly",
			"elevated_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 954275.95,
		"hash": "2c70afcd6d4cb45b093b9922bcab0d76b077f143bb97c22882948825065fd225"
	},
	{
		"id": "cc45d1aef137",
		"ts": "2026-12-19T18:03:01.877Z",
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
		"liquidityUsd": 671847.3,
		"hash": "cc45d1aef1376c0bf8bbeef1dd48b3bd7441b9d1d3cacb19c0ffcd790991554a"
	},
	{
		"id": "81130a5bfd43",
		"ts": "2026-12-19T18:03:02.089Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 1025052.4,
		"hash": "81130a5bfd4387183603246b0dd591a2d3d4374b2eb9e6e294b3af63ca460489"
	},
	{
		"id": "6515f20594e5",
		"ts": "2026-12-19T18:03:02.364Z",
		"symbol": "OWB",
		"token": "0xEF5997c2cf2f6c138196f8A6203afc335206b3c1",
		"score": 78,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.56,
		"flags": [
			"medium_liquidity",
			"mintable",
			"high_holder_concentration"
		],
		"liquidityUsd": 41337.87,
		"hash": "6515f20594e5bd90429cf500ffe18d735651347ba3e100a8a35e84e7dc8b4804"
	},
	{
		"id": "330909d6e5f1",
		"ts": "2026-12-19T18:03:02.581Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 1987490.06,
		"hash": "330909d6e5f12f2fa6b5bbe8626e3a4d1af1f9f44342e310f9f74707b9542fab"
	},
	{
		"id": "c11bb8bbe21a",
		"ts": "2026-12-19T18:03:02.859Z",
		"symbol": "MORPHO",
		"token": "0xBAa5CC21fd487B8Fcc2F632f3F4E8D37262a0842",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 641131.32,
		"hash": "c11bb8bbe21aca1783823d0eed720b1e81e45d7bb612eae073141c6714ba28f1"
	},
	{
		"id": "d788b711f18f",
		"ts": "2026-12-19T18:03:03.062Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2258660.19,
		"hash": "d788b711f18fde795e205449aa8f742f8dabe12baf1fbbec8e8522e6e563ef24"
	},
	{
		"id": "5dab7f8211d8",
		"ts": "2026-12-19T18:03:03.301Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 613537.52,
		"hash": "5dab7f8211d8e252d72b414ee76f12d7846e1f3baf07c9661589788e9481cab7"
	},
	{
		"id": "6770d52d1400",
		"ts": "2026-12-19T13:48:31.539Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 71376819.99,
		"hash": "6770d52d14009319df3969e632a6b23b60982487cf87dba0cfbdff501009dc76"
	},
	{
		"id": "cce1bae914d9",
		"ts": "2026-12-19T13:48:31.870Z",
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
		"liquidityUsd": 22522118.18,
		"hash": "cce1bae914d9fcc7201c1d132c3e503b507a01b3d37003266554581f2a6e95fe"
	},
	{
		"id": "a8dbba47d0d4",
		"ts": "2026-12-19T13:48:32.105Z",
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
		"liquidityUsd": 295367.37,
		"hash": "a8dbba47d0d4c03aa221e53dfe7ad08ce2aa983299775f25f51de5a548cc1cda"
	},
	{
		"id": "eb45872b9d7f",
		"ts": "2026-12-19T13:48:32.352Z",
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
		"liquidityUsd": 2499661.82,
		"hash": "eb45872b9d7f794af80ae5cc3238ab5140403cee7a2343ae7423d1996682b24f"
	},
	{
		"id": "d4dd4491c095",
		"ts": "2026-12-19T13:48:32.608Z",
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
		"liquidityUsd": 309169.46,
		"hash": "d4dd4491c09581008622ea85007b5d2df7b10c7ef40db5402c40227f43f2d81c"
	},
	{
		"id": "27b0dce523ef",
		"ts": "2026-12-19T13:48:32.851Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 708740.3,
		"hash": "27b0dce523ef43847ab89fecfeaec944c3c206e79ad1e217e60072377684fccb"
	},
	{
		"id": "52eec97ab3e5",
		"ts": "2026-12-19T13:48:33.103Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4817903.29,
		"hash": "52eec97ab3e562ee91e14c89db676e07bf15664a9c1ed5db1e6387b28eca8079"
	},
	{
		"id": "fdec7c3306bd",
		"ts": "2026-12-19T13:48:33.348Z",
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
		"liquidityUsd": 2144467.82,
		"hash": "fdec7c3306bd0f6354f2590f5087f0932b7bc8c7c61357dcbcd662fd4e3fdf02"
	},
	{
		"id": "a32b11de9c37",
		"ts": "2026-12-19T13:48:33.595Z",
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
		"liquidityUsd": 4817887.97,
		"hash": "a32b11de9c37a0983d193a5fc03bfd682d1d9fe764d528753c729d024bae1bc0"
	},
	{
		"id": "2c20e385406c",
		"ts": "2026-12-19T13:48:33.825Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 789787.72,
		"hash": "2c20e385406c947bea7232808f8b2df03df3062fbb289156585c767f7c9a7368"
	},
	{
		"id": "6bf9a7f9285b",
		"ts": "2026-12-19T13:48:34.042Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1017944.78,
		"hash": "6bf9a7f9285b6b10d250be0a895b18c35c5efe0f033eef5bc20e23d81a3fcb2f"
	},
	{
		"id": "9464c291aece",
		"ts": "2026-12-19T13:48:34.257Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 75,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.5,
		"flags": [
			"new_pair_under_24h",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 293404.92,
		"hash": "9464c291aece12c2c230ddcdf3fad0b83410cb3881038f351a2029780d86f40f"
	},
	{
		"id": "50cf5a8089f6",
		"ts": "2026-12-19T13:48:34.471Z",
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
		"liquidityUsd": 7045511.36,
		"hash": "50cf5a8089f631fb015de610f1a16668588fcb2a8d240bb346809df5c4969b44"
	},
	{
		"id": "dfed3f9ab94d",
		"ts": "2026-12-19T13:48:34.683Z",
		"symbol": "MAMO",
		"token": "0x7300B37DfdfAb110d83290A29DfB31B1740219fE",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 246700.56,
		"hash": "dfed3f9ab94da8884f6f4f8bfa5a50a52b57c6ca35df6fe31d12344d5d122b27"
	},
	{
		"id": "09eff77ccc71",
		"ts": "2026-12-19T13:48:34.896Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 680686.47,
		"hash": "09eff77ccc71432964666bab2b2d8cee36dbe362f7ed6023bd8a31ce1696fab7"
	},
	{
		"id": "ca51283762b9",
		"ts": "2026-12-19T13:48:35.286Z",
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
		"liquidityUsd": 876286.79,
		"hash": "ca51283762b9218ab15a2342ecea13b0cfebad92079800531b5e3d3e981f46ab"
	},
	{
		"id": "ae2936d207a6",
		"ts": "2026-12-19T13:48:35.500Z",
		"symbol": "METAc",
		"token": "0xb2000000000000000000008bC8786B856E61707C",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1321264.48,
		"hash": "ae2936d207a63894e3f0ab2a016de6ad5e0b6b2772f149ab24ef3b382d8bbceb"
	},
	{
		"id": "9e55a06b659c",
		"ts": "2026-12-19T13:48:35.702Z",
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
		"liquidityUsd": 897033.59,
		"hash": "9e55a06b659cd458a92fea6354854927758a0065ac61016f812170ec7a721114"
	},
	{
		"id": "43a985fc8d27",
		"ts": "2026-12-19T13:48:35.916Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1660306.59,
		"hash": "43a985fc8d27d8591da83b3c9821ed3ad24605d3293d713956e9e38037bd16a3"
	},
	{
		"id": "6fd6a3aea91e",
		"ts": "2026-12-19T13:48:36.125Z",
		"symbol": "HYPE",
		"token": "0x15D0e0c55a3E7eE67152aD7E89acf164253Ff68d",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 331086.21,
		"hash": "6fd6a3aea91eab54f437ab7cd2184d6cf67ee702e7d8e8aae1f8736d04c03b45"
	},
	{
		"id": "1a1286b2367c",
		"ts": "2026-12-19T07:23:54.569Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 71069103.53,
		"hash": "1a1286b2367c63dd37515cbd7ec39e5c6ac960fc7b0f06283152be14a0e19923"
	},
	{
		"id": "3342a46575b4",
		"ts": "2026-12-19T07:23:54.780Z",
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
		"liquidityUsd": 22937510.09,
		"hash": "3342a46575b42795af82f5750c7ffb8f324c3a5260c0f63b27c8c7243e3c0469"
	},
	{
		"id": "a5401f4cdd19",
		"ts": "2026-12-19T07:23:55.032Z",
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
		"liquidityUsd": 291299.99,
		"hash": "a5401f4cdd1982b6492447abbf078b0d0a4220144f64b17927f26b30e0236b88"
	},
	{
		"id": "241ec496410f",
		"ts": "2026-12-19T07:23:55.221Z",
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
		"liquidityUsd": 2468642.85,
		"hash": "241ec496410f616838e2d34fa4b74b2696b733fcdd1e2008a7a7237098e9770b"
	},
	{
		"id": "90472e78ca17",
		"ts": "2026-12-19T07:23:55.421Z",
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
		"liquidityUsd": 340620.02,
		"hash": "90472e78ca17a431fac5ecb79de056b0b74204cfe80e4fad15ea407bfad39d55"
	},
	{
		"id": "80cfc380b718",
		"ts": "2026-12-19T07:23:55.657Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 710171.65,
		"hash": "80cfc380b7187ef1fc9cededd4823e17bc5355c0fefe4443d07cd30ec1284b2c"
	},
	{
		"id": "a3dac83721f9",
		"ts": "2026-12-19T07:23:55.866Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4761718.56,
		"hash": "a3dac83721f971e711e37136ef1a4c2a8185d97dc1d89007c9d6c3bf47573a0b"
	},
	{
		"id": "0f8a07429bd9",
		"ts": "2026-12-19T07:23:56.054Z",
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
		"liquidityUsd": 2174855.55,
		"hash": "0f8a07429bd93d24011dda56cfcb9fab8c99bff8eb384db5f568c22b459a252f"
	},
	{
		"id": "4822e5c92041",
		"ts": "2026-12-19T07:23:56.254Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 1090975.46,
		"hash": "4822e5c9204124aa12a6abd4404716827d6910d1bb5a5a30ef25975b11539664"
	},
	{
		"id": "04e4b566cebe",
		"ts": "2026-12-19T07:23:56.464Z",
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
		"liquidityUsd": 4761996.97,
		"hash": "04e4b566cebec7517c85759142177cd65d07ab07e1ddcf4271b5332dfa20a7c2"
	},
	{
		"id": "ec4dcb51f685",
		"ts": "2026-12-19T07:23:56.656Z",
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
		"liquidityUsd": 7079322.34,
		"hash": "ec4dcb51f68541836448260dc4186e68cee5a2cc347fd5fc65274397c3780172"
	},
	{
		"id": "30832faa0418",
		"ts": "2026-12-19T07:23:56.843Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 75,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.5,
		"flags": [
			"new_pair_under_24h",
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 294016.83,
		"hash": "30832faa04181ed9b16c157de17bd9e930d9afd4e094ff8a66f9001f2e91cb45"
	},
	{
		"id": "877510c2e0e6",
		"ts": "2026-12-19T07:23:57.037Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 787954.4,
		"hash": "877510c2e0e61895757c2da3468a14d830e5db4720b7f379def0a1480b5bd20a"
	},
	{
		"id": "292d15bebe61",
		"ts": "2026-12-19T07:23:57.228Z",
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
		"liquidityUsd": 165708.71,
		"hash": "292d15bebe6183d8046ef0716c63dfb59388c8693bfa0e73b6557cb09cc751b0"
	},
	{
		"id": "8d0884024b2d",
		"ts": "2026-12-19T07:23:57.412Z",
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
		"liquidityUsd": 1306825.68,
		"hash": "8d0884024b2d76571f9931686c13823ab9f5a8def292770d2112e2403368aacb"
	},
	{
		"id": "429d7101064d",
		"ts": "2026-12-19T07:23:57.612Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 684514.23,
		"hash": "429d7101064d8815091ff9086dc16cc988aed1ed445218042421f8ae9903962a"
	},
	{
		"id": "5952bb1c8799",
		"ts": "2026-12-19T07:23:57.811Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 592372.75,
		"hash": "5952bb1c8799d6cebb76936c1e2fdb41696e6eebfa15b4a175fcdc9c3a1d1212"
	},
	{
		"id": "41097af93e3b",
		"ts": "2026-12-19T07:23:58.010Z",
		"symbol": "HYPE",
		"token": "0x15D0e0c55a3E7eE67152aD7E89acf164253Ff68d",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 314315.85,
		"hash": "41097af93e3b0f8372c2b3c6045b067c002f06fa0a77ad1274a618bd8b9faa6c"
	},
	{
		"id": "82710d9ab2c1",
		"ts": "2026-12-19T07:23:58.189Z",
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
		"liquidityUsd": 858371.4,
		"hash": "82710d9ab2c16c7cdda53be4febafb2295949dc310d459901fc4a2a3ffa5f4e6"
	},
	{
		"id": "8fab3440300d",
		"ts": "2026-12-19T01:51:58.867Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 70959330.59,
		"hash": "8fab3440300da63128848860f53609960c540ae0d85fc609ed210b88e57f8d89"
	},
	{
		"id": "f4b69a10f575",
		"ts": "2026-12-19T01:51:59.540Z",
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
		"liquidityUsd": 22999121.08,
		"hash": "f4b69a10f57527422b535f1d3462c58c3823ed0d81f1dc349371fbcffe0c705d"
	},
	{
		"id": "63bcbd599d45",
		"ts": "2026-12-19T01:52:00.003Z",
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
		"liquidityUsd": 289141.62,
		"hash": "63bcbd599d45cfbd4e9f9b2b6d2355a1d616f5e797a8df4751fdab6f9a0446d0"
	},
	{
		"id": "859296055572",
		"ts": "2026-12-19T01:52:00.476Z",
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
		"liquidityUsd": 2463265.46,
		"hash": "8592960555722ee01aa360dcf7c88e9dc7ffc9839b781ede2407de4681b9e2f0"
	},
	{
		"id": "27dfba960456",
		"ts": "2026-12-19T01:52:00.739Z",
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
		"liquidityUsd": 325649.14,
		"hash": "27dfba960456223953b2581e8a9efd0485e78ae387473c0abb5a5e4003fb1c20"
	},
	{
		"id": "b3cb6d7a3d82",
		"ts": "2026-12-19T01:52:00.983Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 697181.87,
		"hash": "b3cb6d7a3d8230cc4c6c7d2002a5b212e331fb8b32b76d84b5c93ef19af50a0a"
	},
	{
		"id": "48718987ac41",
		"ts": "2026-12-19T01:52:01.452Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4498241.18,
		"hash": "48718987ac41872dbf8300b2d3f08c09965b19c783e68e1cf2f13bcf2738ce69"
	},
	{
		"id": "7aa321c37104",
		"ts": "2026-12-19T01:52:01.711Z",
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
		"liquidityUsd": 2161290.23,
		"hash": "7aa321c37104bb2de7382a79859016e60d09caba49be3c706f41aa1dca6fb045"
	},
	{
		"id": "54e982063d17",
		"ts": "2026-12-19T01:52:02.037Z",
		"symbol": "REI",
		"token": "0x6B2504A03ca4D43d0D73776F6aD46dAb2F2a4cFD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 983416.13,
		"hash": "54e982063d17cb157dcdda57437c3f8d4fbea22a6f34dd1ac858935bb842284c"
	},
	{
		"id": "350d1c8e6200",
		"ts": "2026-12-19T01:52:02.294Z",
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
		"liquidityUsd": 4489008.13,
		"hash": "350d1c8e620009d23e28ef5d78201e42d97bab2e847166ffe283a7b5a237d52e"
	},
	{
		"id": "1c818c77f6c0",
		"ts": "2026-12-19T01:52:02.760Z",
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
		"liquidityUsd": 7122626.18,
		"hash": "1c818c77f6c0afa83dc6f416d4d5eb54c78bac33ad1ade500f8eb01cc01d8eaf"
	},
	{
		"id": "2075a65f5346",
		"ts": "2026-12-19T01:52:03.032Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 73,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.46,
		"flags": [
			"new_pair_under_24h",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 298538.48,
		"hash": "2075a65f5346aeb82f10e3448552e48e54f3b2b07586278083995460ac764f18"
	},
	{
		"id": "469f7618fa6d",
		"ts": "2026-12-19T01:52:03.626Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 786689.71,
		"hash": "469f7618fa6dad2c35790d9a16d7a5f3c987cd0e79bfc96e398b241824f8ec88"
	},
	{
		"id": "a0db16522f83",
		"ts": "2026-12-19T01:52:03.859Z",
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
		"liquidityUsd": 1310036.92,
		"hash": "a0db16522f83176f444a51f259d82b8e4916ed3e26cb1f3130f65a88dbc22417"
	},
	{
		"id": "9f94aa6654a6",
		"ts": "2026-12-19T01:52:04.082Z",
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
		"liquidityUsd": 165565.12,
		"hash": "9f94aa6654a62c7a9a741433bab61aca3b61c616adc60f3bfcbf77be7ed216fa"
	},
	{
		"id": "3ddfec15bd04",
		"ts": "2026-12-19T01:52:04.313Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 677036.26,
		"hash": "3ddfec15bd0493f2d2211e1866767ffbf9ac7bcee16c12c770d6f0263bf179d9"
	},
	{
		"id": "57e4a85ecdef",
		"ts": "2026-12-19T01:52:04.518Z",
		"symbol": "HYPE",
		"token": "0x15D0e0c55a3E7eE67152aD7E89acf164253Ff68d",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 312213.03,
		"hash": "57e4a85ecdef25075aab081b23285db8f43e6c9e0133c11f8ed62f80f781fbff"
	},
	{
		"id": "77c04ef8f863",
		"ts": "2026-12-19T01:52:04.760Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 587355.11,
		"hash": "77c04ef8f863c29afdc2914107354c5a7ff462f52d22e5a5120bb1fb36cf1415"
	},
	{
		"id": "865def8a8534",
		"ts": "2026-12-19T01:52:04.964Z",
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
		"liquidityUsd": 850609.17,
		"hash": "865def8a8534b3a9184cf2bd87d5a15d34a3ecc25926fafb1c2c9333184fe27d"
	},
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
	}
]
