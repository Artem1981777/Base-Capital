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
	"updatedAt": "2026-12-30T01:09:59.672Z",
	"tokensScored": 25435,
	"verdictsIssued": 25435,
	"safe": 21561,
	"risky": 1781,
	"likelyRug": 2093,
	"ticks": 1418
}

export const verdicts: AgentVerdict[] = [
	{
		"id": "4fa1e734a2b0",
		"ts": "2026-12-30T01:09:54.455Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71645297.53,
		"hash": "4fa1e734a2b0580a41cdb2b99e4327a7201cdd9619c8da8e85e14bf7eaa0cc6d"
	},
	{
		"id": "6d6c4ca249ab",
		"ts": "2026-12-30T01:09:54.712Z",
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
		"liquidityUsd": 26255092.98,
		"hash": "6d6c4ca249abbf4a74cb212f2002f424c46ad6772803990865c58821967fc9f7"
	},
	{
		"id": "9009eaba99fc",
		"ts": "2026-12-30T01:09:55.023Z",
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
		"liquidityUsd": 268436.18,
		"hash": "9009eaba99fcb6f0dbb18d8b75a43f5e25ed39b039055d24fbaa6a2ba898859f"
	},
	{
		"id": "0e7a6bad4faf",
		"ts": "2026-12-30T01:09:55.351Z",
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
		"liquidityUsd": 2381376.54,
		"hash": "0e7a6bad4faf972d91c454010d4a096987fe712d53fec469d625a6ca16ae1a11"
	},
	{
		"id": "69716a61e662",
		"ts": "2026-12-30T01:09:55.587Z",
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
		"liquidityUsd": 314217.48,
		"hash": "69716a61e662465bd660fdabf416e59b50dd0bf5573eaa1c38075e6a1208d488"
	},
	{
		"id": "34099b8d4272",
		"ts": "2026-12-30T01:09:55.940Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 670389.08,
		"hash": "34099b8d4272777a9c5bd8871b7f2aff63e870f85872c05fe1225aac50b47178"
	},
	{
		"id": "7fcebc94c237",
		"ts": "2026-12-30T01:09:56.190Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4381561.76,
		"hash": "7fcebc94c237e1cb329e1e3bdc438fd8ac454961276e632d47a67aa35daf9313"
	},
	{
		"id": "f9d04476d6c1",
		"ts": "2026-12-30T01:09:56.539Z",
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
		"liquidityUsd": 2533068.61,
		"hash": "f9d04476d6c1958d7f3d3464ec2700d03161891317677412af0fc54044190911"
	},
	{
		"id": "82b422dc2fe1",
		"ts": "2026-12-30T01:09:56.878Z",
		"symbol": "TRUST",
		"token": "0x6cd905dF2Ed214b22e0d48FF17CD4200C1C6d8A3",
		"score": 22,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.56,
		"flags": [
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 130559.74,
		"hash": "82b422dc2fe1452e7f6da599d42f0ca39a67a7e431aeeaf0e838169e96a299b5"
	},
	{
		"id": "dc3a86cd602a",
		"ts": "2026-12-30T01:09:57.118Z",
		"symbol": "ICNT",
		"token": "0xE0Cd4cAcDdcBF4f36e845407CE53E87717b6601d",
		"score": 0,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 1,
		"flags": [
			"volume_liquidity_anomaly",
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 152259.63,
		"hash": "dc3a86cd602a1c428a0ef96b7806ab3135fce2fffabd85a9fe1c12855b0760d7"
	},
	{
		"id": "edb830f9edcf",
		"ts": "2026-12-30T01:09:57.371Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 244399.96,
		"hash": "edb830f9edcfb366480bfdf51b566f3e58c8b6c6c59336fbcdb9fa7fd9a05097"
	},
	{
		"id": "70172501ec56",
		"ts": "2026-12-30T01:09:57.618Z",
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
		"liquidityUsd": 189717.97,
		"hash": "70172501ec5628784f609ce3c818eac322e9495889e64b64b1134168b4926e06"
	},
	{
		"id": "f51d0cce2521",
		"ts": "2026-12-30T01:09:57.841Z",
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
		"liquidityUsd": 7879243.98,
		"hash": "f51d0cce25211e366d1b4fc57904163decfd3d6d60ef20ad36fff6d80e2bed4d"
	},
	{
		"id": "aa0809843bd1",
		"ts": "2026-12-30T01:09:58.080Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 225293.45,
		"hash": "aa0809843bd18049d01eb8f19466c596e2a8633791811b5d6914fed7fb4dffd6"
	},
	{
		"id": "293dc482ffc8",
		"ts": "2026-12-30T01:09:58.314Z",
		"symbol": "DOT",
		"token": "0x23A2847d772803f9EFC64B4277b782b06296FE51",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 340750.21,
		"hash": "293dc482ffc8a34c45adbb84ebf3ffc6482207858a6cdc161895d2f33df94ae3"
	},
	{
		"id": "44bea7088cf1",
		"ts": "2026-12-30T01:09:58.606Z",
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
		"liquidityUsd": 4381561.76,
		"hash": "44bea7088cf17bfec312e83dc738eb99ff18bca3250142e97cc0469e16216441"
	},
	{
		"id": "ce0f229dae82",
		"ts": "2026-12-30T01:09:58.824Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3133993.86,
		"hash": "ce0f229dae828a081d962c13904fe3d98ff6da37679e39c1e812bdeff1214116"
	},
	{
		"id": "17298eec0ac6",
		"ts": "2026-12-30T01:09:59.155Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 650687.63,
		"hash": "17298eec0ac6b995c7b3c30dfd2fe41aa3229250eec5ca464124471ab3e49dbd"
	},
	{
		"id": "219e1150995a",
		"ts": "2026-12-30T01:09:59.431Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3379683.4,
		"hash": "219e1150995aebb8d9401c0e3c5a27179592cb0e36f1647c670e0e95e8827f6d"
	},
	{
		"id": "200ac7198c6a",
		"ts": "2026-12-30T01:09:59.672Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1977762.81,
		"hash": "200ac7198c6adb64692010a2bf2c369b27fcc3b12b66e79889d4b1459cb11b49"
	},
	{
		"id": "27bf7f29a929",
		"ts": "2026-12-29T19:46:42.132Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 70046615.6,
		"hash": "27bf7f29a929e8560438ff899cc333b3847555d66496617a7b326e51cc81d5ed"
	},
	{
		"id": "a626b8b3d9f2",
		"ts": "2026-12-29T19:46:42.402Z",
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
		"liquidityUsd": 26032107.08,
		"hash": "a626b8b3d9f232260433ec99a4f7bcc0da2c5fbcd5243a16214188f43c2f6f8e"
	},
	{
		"id": "7faab6c8cc94",
		"ts": "2026-12-29T19:46:42.657Z",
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
		"liquidityUsd": 247828.47,
		"hash": "7faab6c8cc940b9a3928f17e5c8ac8ea7971c84ca08b05cf228dd27b5a097fc4"
	},
	{
		"id": "09be779dd5a8",
		"ts": "2026-12-29T19:46:42.897Z",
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
		"liquidityUsd": 2363106.56,
		"hash": "09be779dd5a84814d77222afa88314c6b3e9cc42fa46db85d8951b6b21c2e317"
	},
	{
		"id": "34b79475f0f5",
		"ts": "2026-12-29T19:46:43.178Z",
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
		"liquidityUsd": 312736.35,
		"hash": "34b79475f0f5605bd225d05e13d37296387397cbcb0816d16ca47d98e45a74ef"
	},
	{
		"id": "e4510b70c968",
		"ts": "2026-12-29T19:46:43.537Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 670389.08,
		"hash": "e4510b70c9687130eaee864858a2046754fa95ae9ee6ecc45eae582bd0ce084d"
	},
	{
		"id": "53669d42ab6f",
		"ts": "2026-12-29T19:46:43.782Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4383902.01,
		"hash": "53669d42ab6fa5cd35c8800db9c1adfcae22bfcf7551378d7fa392accfcd7cbc"
	},
	{
		"id": "210cc3f88604",
		"ts": "2026-12-29T19:46:44.026Z",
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
		"liquidityUsd": 2533034.75,
		"hash": "210cc3f88604d8b3045f208f5d568b9de4bb90efd6189cfe0c43228bff5c252a"
	},
	{
		"id": "5ef9d459cfd8",
		"ts": "2026-12-29T19:46:44.274Z",
		"symbol": "ICNT",
		"token": "0xE0Cd4cAcDdcBF4f36e845407CE53E87717b6601d",
		"score": 0,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 1,
		"flags": [
			"volume_liquidity_anomaly",
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 151333.21,
		"hash": "5ef9d459cfd84fb5c63ca24c588ec9b30e686f2e920641845342ed9dc727b58f"
	},
	{
		"id": "76c35c64a214",
		"ts": "2026-12-29T19:46:44.534Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 7905334.73,
		"hash": "76c35c64a2142f7f1706dc41f8ac80f19cbb25e4f21674670c5f5c6c072d3d8b"
	},
	{
		"id": "7e497913b7c3",
		"ts": "2026-12-29T19:46:44.797Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 241455.42,
		"hash": "7e497913b7c3b982802a4d04ce2834e5530f3c1bf19fc47d895cf49126f56305"
	},
	{
		"id": "034131815425",
		"ts": "2026-12-29T19:46:45.022Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 262366.21,
		"hash": "034131815425d52a7443d6149005e0df2e5e773eb8c68a63d2ad2e3abe15830c"
	},
	{
		"id": "d79bf00f626f",
		"ts": "2026-12-29T19:46:45.269Z",
		"symbol": "DOT",
		"token": "0x23A2847d772803f9EFC64B4277b782b06296FE51",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 322039.63,
		"hash": "d79bf00f626ff54a56f8220b2beae51eb95590861f6e6e5e8b269eb2f18d9dc0"
	},
	{
		"id": "9d0b5311858b",
		"ts": "2026-12-29T19:46:45.495Z",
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
		"liquidityUsd": 238045.5,
		"hash": "9d0b5311858b68d20fa8d2fcce87b4a2ae35836d0096d2cc418393f01ee51056"
	},
	{
		"id": "de52de1cf67e",
		"ts": "2026-12-29T19:46:45.722Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2967441.12,
		"hash": "de52de1cf67eceb8b2017b0fc577ef5386d834e75cd4d2f0d02e1e0c78e31857"
	},
	{
		"id": "97ddf188a3a0",
		"ts": "2026-12-29T19:46:45.963Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 636677.27,
		"hash": "97ddf188a3a03863203aad6c8c6b8695923137b45552f7ee42d87f02dce3db23"
	},
	{
		"id": "b8f71f1ad08e",
		"ts": "2026-12-29T19:46:46.211Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2993023.78,
		"hash": "b8f71f1ad08e29840b38f26c4c7195ee2c34112444314441b89689a9bfe1ed0a"
	},
	{
		"id": "7afecaaab65c",
		"ts": "2026-12-29T19:46:46.437Z",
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
		"liquidityUsd": 4384067.31,
		"hash": "7afecaaab65c1e51695fd03c04c490047861cb2fc6c0ddf25b3f7cfcc858a93f"
	},
	{
		"id": "9dc9ebb7d4e4",
		"ts": "2026-12-29T19:46:46.659Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 184386.63,
		"hash": "9dc9ebb7d4e4abc1f4d959568acbaa423cfdc773e5963630d1bd2bf92a8e147f"
	},
	{
		"id": "6926a1cfb122",
		"ts": "2026-12-29T19:46:46.887Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1968063.28,
		"hash": "6926a1cfb12279b5c3b8964a083142179d9e8dd27733f50fbb3a25d064a3f395"
	},
	{
		"id": "99b8077436c5",
		"ts": "2026-12-29T11:58:35.735Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71491197.52,
		"hash": "99b8077436c54252672aef580cf5b77c813fbb3537c35259618984a7b47ea171"
	},
	{
		"id": "5c977d9d55e7",
		"ts": "2026-12-29T11:58:36.160Z",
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
		"liquidityUsd": 26300327.4,
		"hash": "5c977d9d55e72fb5575ab1bab805f4f3a511626f893a192764d5a32a05c680e2"
	},
	{
		"id": "7618c2341264",
		"ts": "2026-12-29T11:58:36.617Z",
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
		"liquidityUsd": 252179.2,
		"hash": "7618c23412649b2080e2d79fbd713442864c5220bddeb881c38cd10ceffbb73b"
	},
	{
		"id": "2e2181944367",
		"ts": "2026-12-29T11:58:36.949Z",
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
		"liquidityUsd": 2373610.47,
		"hash": "2e218194436751026055c3fcabba4955062d7840e31b7f9fc3c0f9c566e882cc"
	},
	{
		"id": "92a4c308f2ef",
		"ts": "2026-12-29T11:58:37.197Z",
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
		"liquidityUsd": 320052.68,
		"hash": "92a4c308f2effcbd99981425e1f5d59435e12fd13a4068f93b8c9f212affcb98"
	},
	{
		"id": "6ff329ab0836",
		"ts": "2026-12-29T11:58:37.421Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 681617.89,
		"hash": "6ff329ab08363409fa081d74ae7b9754b3676676339dbffde70272a395b60213"
	},
	{
		"id": "6790663ca9fa",
		"ts": "2026-12-29T11:58:37.668Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 3524640.07,
		"hash": "6790663ca9fa166f4a1c5d0111e5acde38aad9f4cdcda0d31e85ee429c9a95b8"
	},
	{
		"id": "9ac65b7c7feb",
		"ts": "2026-12-29T11:58:37.912Z",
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
		"liquidityUsd": 2306548.92,
		"hash": "9ac65b7c7feba77ba41d3bc307fb7216a70128ca8edaadefb19e2ab93d65e734"
	},
	{
		"id": "a0735c712c0d",
		"ts": "2026-12-29T11:58:38.164Z",
		"symbol": "ICNT",
		"token": "0xE0Cd4cAcDdcBF4f36e845407CE53E87717b6601d",
		"score": 0,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 1,
		"flags": [
			"volume_liquidity_anomaly",
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 157664.55,
		"hash": "a0735c712c0d978016cfdc72f785649da3eaab7310a221a7f0b6ae945bb7277c"
	},
	{
		"id": "b009cb14835e",
		"ts": "2026-12-29T11:58:38.421Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 8168735.62,
		"hash": "b009cb14835e878aefbddfe50a6766fc97584f3004da3f3f6d7ea699540d8b8f"
	},
	{
		"id": "a86f56f944a2",
		"ts": "2026-12-29T11:58:38.651Z",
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
		"liquidityUsd": 814385.06,
		"hash": "a86f56f944a294fd73e623f06249bb50d29326eaf89d18eb251dc3619734a248"
	},
	{
		"id": "f834eea903fc",
		"ts": "2026-12-29T11:58:38.861Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 190482.8,
		"hash": "f834eea903fc68c3b444238ec5b29ff16c6c14eaced50eed7f975dfd6ed1b057"
	},
	{
		"id": "cf845b915594",
		"ts": "2026-12-29T11:58:39.091Z",
		"symbol": "DOT",
		"token": "0x23A2847d772803f9EFC64B4277b782b06296FE51",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 350031.77,
		"hash": "cf845b915594155a107fc82564ff601e29a359baef048a8309ace5a20e55d4e8"
	},
	{
		"id": "73185c4393d2",
		"ts": "2026-12-29T11:58:39.304Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3083433.53,
		"hash": "73185c4393d261e0fa6d04a389ef219bd3632b65de1d69de5e668b3c63bec5c0"
	},
	{
		"id": "1bd5fd14a5e4",
		"ts": "2026-12-29T11:58:39.536Z",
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
		"liquidityUsd": 4418095.07,
		"hash": "1bd5fd14a5e4bd8ca53c05ad754044b3cfc8f610f94d1b80d31b2b130d4b7e40"
	},
	{
		"id": "026dfa97968c",
		"ts": "2026-12-29T11:58:39.746Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2915285.21,
		"hash": "026dfa97968c08ca3e9c93ccb58bbbb58d5ad93c2c56ef16befa450acaf97d47"
	},
	{
		"id": "27d5dba13cdd",
		"ts": "2026-12-29T11:58:39.975Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 631657.79,
		"hash": "27d5dba13cdda8f7d6774c2774a4000cabe7d323f129ca3712bea9d5883d589f"
	},
	{
		"id": "7c2d3b8f5452",
		"ts": "2026-12-29T11:58:40.183Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 606842.02,
		"hash": "7c2d3b8f5452c5407877de7b9347c223891abd856aa2c62ea448acacd2a07c56"
	},
	{
		"id": "3c9111c91f00",
		"ts": "2026-12-29T11:58:40.412Z",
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
		"liquidityUsd": 1164232.54,
		"hash": "3c9111c91f00f1e1f92ad945a6b26ebc3d5978d4e41417fee9f81048b0fbd34e"
	},
	{
		"id": "062c33d570da",
		"ts": "2026-12-29T11:58:40.622Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2031866.15,
		"hash": "062c33d570da7157b6b62dfa79d178b6f200b095464731d1f8c914eab170b6ab"
	},
	{
		"id": "23ce54c97d63",
		"ts": "2026-12-29T03:27:24.400Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72167107.72,
		"hash": "23ce54c97d637b4384fdd6b399cc24d4db8115e1a953b73eff988f69e2d4ebdd"
	},
	{
		"id": "621f7882e265",
		"ts": "2026-12-29T03:27:24.902Z",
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
		"liquidityUsd": 28262163.57,
		"hash": "621f7882e265736bb534bddfa1ffaa7fb59414da19d071e617f3f2aa34e73165"
	},
	{
		"id": "faace50bf579",
		"ts": "2026-12-29T03:27:25.360Z",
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
		"liquidityUsd": 255795.02,
		"hash": "faace50bf5790b1327bd8712d2f1d3da25506a810122ed1a18954756a1e6d51a"
	},
	{
		"id": "bbcea53c4756",
		"ts": "2026-12-29T03:27:25.775Z",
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
		"liquidityUsd": 2410181.65,
		"hash": "bbcea53c47560ab767410e20e77c20851203665583c61318f9789514cdf12b4c"
	},
	{
		"id": "dec7d5da4d95",
		"ts": "2026-12-29T03:27:26.153Z",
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
		"liquidityUsd": 326430.88,
		"hash": "dec7d5da4d95ff822ed34e9b50c30fbe8fbe1fcb5a93ccef7cd3c98ba5049f8c"
	},
	{
		"id": "575ec5dda62c",
		"ts": "2026-12-29T03:27:26.375Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 684586.01,
		"hash": "575ec5dda62c4465359446cace12620658dab1fd4007536e27aa26f2e68cc84e"
	},
	{
		"id": "96e0c5dc81c1",
		"ts": "2026-12-29T03:27:26.590Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4482916.74,
		"hash": "96e0c5dc81c19adab8a47573fa9bdede5167d9d57d7540c7bdaad74e87edb200"
	},
	{
		"id": "7a17dfab6296",
		"ts": "2026-12-29T03:27:26.898Z",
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
		"liquidityUsd": 2350276.85,
		"hash": "7a17dfab6296d3413be396cce7147d46b9a7897b56d58150093bc035a0a79517"
	},
	{
		"id": "79f397164590",
		"ts": "2026-12-29T03:27:27.096Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 8159751.54,
		"hash": "79f397164590924bebc5537421c399496bbc68737ce699e59eba759916f0c5aa"
	},
	{
		"id": "6ea7cc3675dd",
		"ts": "2026-12-29T03:27:27.330Z",
		"symbol": "ICNT",
		"token": "0xE0Cd4cAcDdcBF4f36e845407CE53E87717b6601d",
		"score": 0,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 1,
		"flags": [
			"volume_liquidity_anomaly",
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 132963.27,
		"hash": "6ea7cc3675dd1a6f02a7a4c47c2051fd4c273b2d37720a31c353548f9469f431"
	},
	{
		"id": "d4e0fc5699c0",
		"ts": "2026-12-29T03:27:27.520Z",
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
		"liquidityUsd": 586584.02,
		"hash": "d4e0fc5699c02be8edecc06fd221d87d3847fe06f8d524bf2841a34e8ab4adb1"
	},
	{
		"id": "a2e104c47e89",
		"ts": "2026-12-29T03:27:27.734Z",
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
		"liquidityUsd": 849650.63,
		"hash": "a2e104c47e89dd0d4fc5c269fee47623fa683412e9aeeb13131a3f84fb917dae"
	},
	{
		"id": "4b0df4858344",
		"ts": "2026-12-29T03:27:27.958Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4064066.85,
		"hash": "4b0df485834418440833e5a8b17d1c899bf05237c37c4a12ce2ea4e2d69f365e"
	},
	{
		"id": "c45b45ff9fba",
		"ts": "2026-12-29T03:27:28.185Z",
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
		"liquidityUsd": 4482916.74,
		"hash": "c45b45ff9fba020a51489c62258499bffdcec39afa8e596e298029ac91c3935a"
	},
	{
		"id": "efb7b285ae12",
		"ts": "2026-12-29T03:27:28.706Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 638577.41,
		"hash": "efb7b285ae1219b0800330705058133d5c1c45641235198c38c5dbce952f523f"
	},
	{
		"id": "3b3c104054fc",
		"ts": "2026-12-29T03:27:28.920Z",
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
		"liquidityUsd": 1185157.19,
		"hash": "3b3c104054fc3775f8e8b03ca1931054760737794551af87f1aba5460c077af6"
	},
	{
		"id": "31e579d3c429",
		"ts": "2026-12-29T03:27:29.170Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 809377.17,
		"hash": "31e579d3c429053a9224b6cb60b1a459f5826aea7f513342c424c46cc53cd2a3"
	},
	{
		"id": "525d01b360b1",
		"ts": "2026-12-29T03:27:29.519Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 212414.89,
		"hash": "525d01b360b184b19b9864d20549b5ed6bdd742ec372a555d5696f91637c9a4c"
	},
	{
		"id": "133c9d32f9a7",
		"ts": "2026-12-29T03:27:29.750Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3087915.12,
		"hash": "133c9d32f9a73bd4501a206e98480b67407d97af2d03e31cad33de28b24f8c95"
	},
	{
		"id": "2e9110c2c324",
		"ts": "2026-12-29T03:27:30.057Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 708782.57,
		"hash": "2e9110c2c3249200c4972f52bc89c2ea0ccf9bb48ea8043e130e834642f2d29e"
	},
	{
		"id": "d458e6893ce2",
		"ts": "2026-12-28T20:36:10.184Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71213472.33,
		"hash": "d458e6893ce2e71a52506458e91fc97a58c6ec5fece2051028eaf1b939de82f9"
	},
	{
		"id": "53c7e80a1fc8",
		"ts": "2026-12-28T20:36:10.441Z",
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
		"liquidityUsd": 28144156.2,
		"hash": "53c7e80a1fc8177f5073bc961b8e8bc32af762cd079c22df65878de195001b1e"
	},
	{
		"id": "930912b6344f",
		"ts": "2026-12-28T20:36:10.678Z",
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
		"liquidityUsd": 274200.48,
		"hash": "930912b6344fcef18056560850c723dd600520574940031728f1c44cd8eaa3f5"
	},
	{
		"id": "3768982fc353",
		"ts": "2026-12-28T20:36:10.926Z",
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
		"liquidityUsd": 2398427.38,
		"hash": "3768982fc3535984a9216043ad32449275839012efccba9dab2348cb6ed1c914"
	},
	{
		"id": "7b97d1ff0940",
		"ts": "2026-12-28T20:36:11.160Z",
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
		"liquidityUsd": 320279.92,
		"hash": "7b97d1ff0940b9e320b344cde189922b39db63a512142755b009fa0ab759133c"
	},
	{
		"id": "9bd8befece22",
		"ts": "2026-12-28T20:36:11.431Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 674401.31,
		"hash": "9bd8befece22bec9d3196c152da68e2fe230948d440ac31871c7f3439795bc3c"
	},
	{
		"id": "cf0a8d0ea44d",
		"ts": "2026-12-28T20:36:11.649Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4391221.86,
		"hash": "cf0a8d0ea44d92b6deba21147e6c8c9c89088953edb41147104a4678e95abfa9"
	},
	{
		"id": "c965d3a92a35",
		"ts": "2026-12-28T20:36:11.855Z",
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
		"liquidityUsd": 2428340.99,
		"hash": "c965d3a92a35214a8521e0920b4c6fcc0dc3fecdbf81dcec2f2f6dfd30cf023f"
	},
	{
		"id": "e08147f9f553",
		"ts": "2026-12-28T20:36:12.061Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 7989668.99,
		"hash": "e08147f9f553f07fb97afe9885b64d7bd960710ad0edce449c6f2cba2867d4ed"
	},
	{
		"id": "547db6efebe9",
		"ts": "2026-12-28T20:36:12.288Z",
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
		"liquidityUsd": 579386.1,
		"hash": "547db6efebe9ca627d4a1b2331a5a6665f39e70d1cccc3352fc03cb5f59447bb"
	},
	{
		"id": "d7bd7d8c70fa",
		"ts": "2026-12-28T20:36:12.549Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3326802.12,
		"hash": "d7bd7d8c70fa2e4062700f4f555eefe6e71153f9c5ab353db8da07cb2996f4a5"
	},
	{
		"id": "61ad61e7cbb2",
		"ts": "2026-12-28T20:36:12.793Z",
		"symbol": "ICNT",
		"token": "0xE0Cd4cAcDdcBF4f36e845407CE53E87717b6601d",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 129913.52,
		"hash": "61ad61e7cbb2330e4e881cbaedc1eb66a2d81de1c7d1dd0a578583b4093e13aa"
	},
	{
		"id": "2648f3edaef5",
		"ts": "2026-12-28T20:36:13.012Z",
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
		"liquidityUsd": 4392165.06,
		"hash": "2648f3edaef5ffb142ac611c3f532b7c8cb488c1f9183e35fe1bd6496aad0f26"
	},
	{
		"id": "312065e7ba53",
		"ts": "2026-12-28T20:36:13.266Z",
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
		"liquidityUsd": 862514.63,
		"hash": "312065e7ba533601ccce69a1398f23b8069a4c50473fcd14504fb3792dcbf96b"
	},
	{
		"id": "90cf23e60117",
		"ts": "2026-12-28T20:36:13.558Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 641855.24,
		"hash": "90cf23e60117a78bb7c1ac2147b46072bcf2691729ff6c5e0dc22c567fbf6711"
	},
	{
		"id": "ba4b3c33eeaf",
		"ts": "2026-12-28T20:36:13.766Z",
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
		"liquidityUsd": 994606.54,
		"hash": "ba4b3c33eeaf394aa675891271c29e96de37a577c0633032e3021e0baea671d5"
	},
	{
		"id": "8eb9d888cce8",
		"ts": "2026-12-28T20:36:14.076Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 810026.5,
		"hash": "8eb9d888cce86b9b25e7e51d148114ad60cd1bf4f5aa11ddaad3295b8b1be306"
	},
	{
		"id": "8effe7e56f7c",
		"ts": "2026-12-28T20:36:14.372Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2889345.48,
		"hash": "8effe7e56f7ce13bacb831e173c4a4971163ffa87e0cb7f7eebe575c3478306d"
	},
	{
		"id": "dbc0b020d8ee",
		"ts": "2026-12-28T20:36:14.627Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2014640.71,
		"hash": "dbc0b020d8eedf217f50ffb6dcda912f97ffa8c2744a945d29ac502d4e33888d"
	},
	{
		"id": "589c7ea87143",
		"ts": "2026-12-28T20:36:14.866Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 698920.67,
		"hash": "589c7ea8714344eec8185b96010f472d9215e7785f106a46be6dbb311302813c"
	},
	{
		"id": "d5b1e3bff57c",
		"ts": "2026-12-28T09:20:34.825Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 70587965.58,
		"hash": "d5b1e3bff57c772c89aa1db7bf7f4f8f842303744df58334cfc0a81106e07f6b"
	},
	{
		"id": "3e28277482e9",
		"ts": "2026-12-28T09:20:35.402Z",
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
		"liquidityUsd": 26170219,
		"hash": "3e28277482e9ba90f7f1acf86f3d45efb54acad3203e2c093ac0d191b2f2f4c2"
	},
	{
		"id": "f9a97846a72d",
		"ts": "2026-12-28T09:20:35.623Z",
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
		"liquidityUsd": 271047.94,
		"hash": "f9a97846a72d315adaff43cbbac45ce19f4ee8a0cc18cfcd0aceda2dfe1e4f11"
	},
	{
		"id": "b78d3206b267",
		"ts": "2026-12-28T09:20:35.867Z",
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
		"liquidityUsd": 2413191.99,
		"hash": "b78d3206b26708b6d408ecb41c248beaad4c1c1b695219ddedaf15c81328f350"
	},
	{
		"id": "9138b0bff43e",
		"ts": "2026-12-28T09:20:36.088Z",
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
		"liquidityUsd": 304696.66,
		"hash": "9138b0bff43e4a620a1511093c337f51ad361eb505e11d4441b18e8f01a738a4"
	},
	{
		"id": "d6bf68a8f922",
		"ts": "2026-12-28T09:20:36.338Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 671387.12,
		"hash": "d6bf68a8f922ee4daf6f68bc4df4612d374ffdb8f314a82030bb84f57db6b757"
	},
	{
		"id": "1d1ec7182a82",
		"ts": "2026-12-28T09:20:36.567Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4320357.6,
		"hash": "1d1ec7182a82a3683e6d844230f5021034a3c0beeaec7b16d4881607b0dba2f3"
	},
	{
		"id": "b7d879e667ad",
		"ts": "2026-12-28T09:20:37.164Z",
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
		"liquidityUsd": 2405667.12,
		"hash": "b7d879e667adaac72f60971e5ac141e4f29f7a049581923dca73d87771b1708e"
	},
	{
		"id": "c1cbab0b5f9b",
		"ts": "2026-12-28T09:20:37.415Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 5132829.64,
		"hash": "c1cbab0b5f9bb1d81e444f6a71ea8678b591c65195da60a1f7ee77f4c26ddd03"
	},
	{
		"id": "30be0bb0b193",
		"ts": "2026-12-28T09:20:37.710Z",
		"symbol": "BNKR",
		"token": "0x22aF33FE49fD1Fa80c7149773dDe5890D3c76F3b",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 1093760.54,
		"hash": "30be0bb0b19380fc1feb5f3321d1290b65f4620d33f5feff9535600214e9fdc9"
	},
	{
		"id": "db68d7852d67",
		"ts": "2026-12-28T09:20:37.909Z",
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
		"liquidityUsd": 7501045.11,
		"hash": "db68d7852d67ad41105c808b5ce494cf54c12f236e5f098d57bafbf30632dcd7"
	},
	{
		"id": "88874318f437",
		"ts": "2026-12-28T09:20:38.114Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 596897.09,
		"hash": "88874318f4378b4079890bab53636a1a98f95b8d9ab95dd911e06d107ad754af"
	},
	{
		"id": "2071265374b7",
		"ts": "2026-12-28T09:20:38.320Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 803496.75,
		"hash": "2071265374b723f2b8c46731d4c52dbe5d690118dd6e4340ff056d01115cde92"
	},
	{
		"id": "ae37779dce6b",
		"ts": "2026-12-28T09:20:38.522Z",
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
		"liquidityUsd": 851153.21,
		"hash": "ae37779dce6b71b9b45a944d7d71b58dc18794755ebfc56ddf523176bdc17fb4"
	},
	{
		"id": "586c54775d73",
		"ts": "2026-12-28T09:20:38.719Z",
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
		"liquidityUsd": 4333371.41,
		"hash": "586c54775d73dceef9136cf11f7a4b2e4c6a82e4c08b303e778ddf048f9fe916"
	},
	{
		"id": "4d1167e74c01",
		"ts": "2026-12-28T09:20:38.941Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 615767.89,
		"hash": "4d1167e74c01288f80eab1fdd1b84bc402fa6a2655caffd2aa1ef32dc7240244"
	},
	{
		"id": "1098245fe005",
		"ts": "2026-12-28T09:20:39.150Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2049134.34,
		"hash": "1098245fe005567a5afe7e09aba39dd6d94c89911e991dada556e44519a7ca04"
	},
	{
		"id": "e0def6c0f527",
		"ts": "2026-12-28T09:20:39.366Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 801717.28,
		"hash": "e0def6c0f5272570fa6abc83386e3ce7d2f86168de2348a9c64091c9b54acb36"
	},
	{
		"id": "5eee73caa42e",
		"ts": "2026-12-28T09:20:39.565Z",
		"symbol": "MIGGLES",
		"token": "0xB1a03EdA10342529bBF8EB700a06C60441fEf25d",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 260095.06,
		"hash": "5eee73caa42ebe8e1bfd6e035429861e9f6455cb24a0eb86df8469e200445e8e"
	},
	{
		"id": "43e08e1363ca",
		"ts": "2026-12-28T09:20:39.772Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 222772.26,
		"hash": "43e08e1363ca4ab5b2d14cb01fe5e1cb05b2a5ff844b7bfb1cde66ed05b928be"
	},
	{
		"id": "e2cae83f845e",
		"ts": "2026-12-28T01:55:52.779Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71983977.89,
		"hash": "e2cae83f845e03c145e1843fc1846ac6b01b4d168d97fa696b09133e63a6fe91"
	},
	{
		"id": "fbad4711d143",
		"ts": "2026-12-28T01:55:53.032Z",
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
		"liquidityUsd": 26594524.35,
		"hash": "fbad4711d1439f8c0d508b9ba9bf1c7188f00e9aa9dd2f724866a13643664b16"
	},
	{
		"id": "a029245cc8df",
		"ts": "2026-12-28T01:55:53.273Z",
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
		"liquidityUsd": 276531.72,
		"hash": "a029245cc8dfc22a1cadbc1d48ebcba135641b6e9e5e0f87fff7d6576c7e5933"
	},
	{
		"id": "2cbd641e715a",
		"ts": "2026-12-28T01:55:53.520Z",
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
		"liquidityUsd": 2437144.73,
		"hash": "2cbd641e715acf1e795afb65a0b55c58ea3cc0ff69740ae4a0fa163fc963d054"
	},
	{
		"id": "dbcbe3b8570c",
		"ts": "2026-12-28T01:55:53.766Z",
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
		"liquidityUsd": 308586.3,
		"hash": "dbcbe3b8570cf9f8571086f3b60f4abde651c20a265e9f02ae00b56b70b67398"
	},
	{
		"id": "c5f89f8060c1",
		"ts": "2026-12-28T01:55:54.002Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 697481.28,
		"hash": "c5f89f8060c1bed1d942dbb7c139fef63631c30caf63c886017309b163c93582"
	},
	{
		"id": "6e2cf48cb730",
		"ts": "2026-12-28T01:55:54.253Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4349444.18,
		"hash": "6e2cf48cb7309c742e823df9a8aa0c8619051a548d21fc246259db426dcb2d65"
	},
	{
		"id": "dd6cad29ac74",
		"ts": "2026-12-28T01:55:54.489Z",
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
		"liquidityUsd": 2455679.73,
		"hash": "dd6cad29ac74dc09e1aab7f3819eb5f16c60c4d78ea0514e80e3fb8be2aa9a03"
	},
	{
		"id": "2632e944e4d3",
		"ts": "2026-12-28T01:55:54.734Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 831871.52,
		"hash": "2632e944e4d31aa1b2b64409dfea059fdf29327a4c80d0e29a3c5eebbc00f98f"
	},
	{
		"id": "b88f673cfbcb",
		"ts": "2026-12-28T01:55:54.974Z",
		"symbol": "VVV",
		"token": "0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 7489704.43,
		"hash": "b88f673cfbcb967fca68ae784b55f729c99ceb983e02e54f8903badd4af5f831"
	},
	{
		"id": "0b4602bc98a1",
		"ts": "2026-12-28T01:55:55.202Z",
		"symbol": "BNKR",
		"token": "0x22aF33FE49fD1Fa80c7149773dDe5890D3c76F3b",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1143910.73,
		"hash": "0b4602bc98a166853a2b6f63ca844b83d81b830643b594d31d3606aefa775bff"
	},
	{
		"id": "487ab0e5280b",
		"ts": "2026-12-28T01:55:55.431Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4416050.75,
		"hash": "487ab0e5280b1b2c0cc294de4101ea6e96b806f9de5e08215cf0fabbeae449ea"
	},
	{
		"id": "e97650c954c9",
		"ts": "2026-12-28T01:55:55.660Z",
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
		"liquidityUsd": 851236.28,
		"hash": "e97650c954c9152f5a1a5c17f5bccd83147134c521cfb24ba4a8af9b10ebebec"
	},
	{
		"id": "266926fdfebc",
		"ts": "2026-12-28T01:55:55.881Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2091577.05,
		"hash": "266926fdfebccc5ca06f16759ede6b3b5aa2bef40a3168666de8ad5994d088e6"
	},
	{
		"id": "e2c569ff5542",
		"ts": "2026-12-28T01:55:56.112Z",
		"symbol": "MIGGLES",
		"token": "0xB1a03EdA10342529bBF8EB700a06C60441fEf25d",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 266264.47,
		"hash": "e2c569ff5542400a8c8f073f5aa6972790c1170384f933fa09c170fe004ea463"
	},
	{
		"id": "44293a1dd9f1",
		"ts": "2026-12-28T01:55:56.344Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 220158.7,
		"hash": "44293a1dd9f1d0a01e1ee74c3e884940b4aff533e61540b197157aa5d1d00aa8"
	},
	{
		"id": "11f875421816",
		"ts": "2026-12-28T01:55:56.564Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 840663.13,
		"hash": "11f87542181691e80313b612a3a2223790364ca9e13d5a94d5227524e3ca97b4"
	},
	{
		"id": "7ec0f82e5647",
		"ts": "2026-12-28T01:55:56.793Z",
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
		"liquidityUsd": 4349142.87,
		"hash": "7ec0f82e56471cf14677771627f22d1b5e7fc700cfa640f64368d8e95dd02311"
	},
	{
		"id": "c36b86eb2121",
		"ts": "2026-12-28T01:55:57.015Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 618866.67,
		"hash": "c36b86eb2121a358817262ec7abb7a24d6b587181e47a8148ce1ad4b63be0c32"
	},
	{
		"id": "a68ddbb573b5",
		"ts": "2026-12-27T21:51:28.640Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72614431.23,
		"hash": "a68ddbb573b5c4e97ad6badc02e9726d17919c3b35aaf2d0a9a4909af4c3d1e1"
	},
	{
		"id": "dd4467d9d025",
		"ts": "2026-12-27T21:51:28.898Z",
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
		"liquidityUsd": 26786787.17,
		"hash": "dd4467d9d0252cce3531d1006e6205290f5a39613776a21b4d89f684afce72e1"
	},
	{
		"id": "c52c949eef58",
		"ts": "2026-12-27T21:51:29.205Z",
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
		"liquidityUsd": 279572.65,
		"hash": "c52c949eef5826ec5a482f42cc36cc10547d8c663ec7d6b8ddb99b124207a62b"
	},
	{
		"id": "276a232d5f37",
		"ts": "2026-12-27T21:51:29.480Z",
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
		"liquidityUsd": 2468829.5,
		"hash": "276a232d5f37ddfb2a68810dab49912844f39c7e7b9c5e47eb1ad22db11c61ec"
	},
	{
		"id": "e4e712ac58a3",
		"ts": "2026-12-27T21:51:29.745Z",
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
		"liquidityUsd": 313184.69,
		"hash": "e4e712ac58a3e46bb91bea89f587323bf17e740e2de816c92682cc85fc39cb2b"
	},
	{
		"id": "0e791b3b660c",
		"ts": "2026-12-27T21:51:29.990Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 707303.48,
		"hash": "0e791b3b660cd9c4f9bab65b8cf5fa9633c9852f5c9acdeb5c7cea3c50eaebca"
	},
	{
		"id": "3759f9b78917",
		"ts": "2026-12-27T21:51:30.220Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4395592.11,
		"hash": "3759f9b78917b387413844e6c3a3d0d57216f4bf6f324f017e7668825e4b3ae5"
	},
	{
		"id": "905642db0c66",
		"ts": "2026-12-27T21:51:30.567Z",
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
		"liquidityUsd": 2485957.73,
		"hash": "905642db0c6600c638a11adb45f3f2b6a7e42e22a80940405729eb1d85ece0cf"
	},
	{
		"id": "0c22088be4dc",
		"ts": "2026-12-27T21:51:30.774Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 847417.59,
		"hash": "0c22088be4dc778c270003716a51bb454b52138a47be619222561c5ef44b9bbb"
	},
	{
		"id": "cc7775b8e84a",
		"ts": "2026-12-27T21:51:30.990Z",
		"symbol": "BNKR",
		"token": "0x22aF33FE49fD1Fa80c7149773dDe5890D3c76F3b",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 1149900.68,
		"hash": "cc7775b8e84a3460a3b81782224520f858bd1cf5af3634e15782562c326919e1"
	},
	{
		"id": "2ade02c0b6bb",
		"ts": "2026-12-27T21:51:31.251Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2111711.01,
		"hash": "2ade02c0b6bbfdb607da73e76dffe2690395b7a10149c35105aa78d8d8e0cc74"
	},
	{
		"id": "01306030609c",
		"ts": "2026-12-27T21:51:31.488Z",
		"symbol": "MIGGLES",
		"token": "0xB1a03EdA10342529bBF8EB700a06C60441fEf25d",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 270693.82,
		"hash": "01306030609c39c1242d3778a270352225e4a58c876a3319a33307828b05f59f"
	},
	{
		"id": "c91d9d84885f",
		"ts": "2026-12-27T21:51:31.745Z",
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
		"liquidityUsd": 868470.05,
		"hash": "c91d9d84885feca88dc5e7ce7e10b929af2eedb195d80f88599407460e8bee9c"
	},
	{
		"id": "0bb4137baa60",
		"ts": "2026-12-27T21:51:31.987Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 622790.47,
		"hash": "0bb4137baa6048e7b96cad5fea3e8e177cfe1c3c978bb8783c386bc53068d504"
	},
	{
		"id": "682d04ccd1c4",
		"ts": "2026-12-27T21:51:32.256Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 258089.85,
		"hash": "682d04ccd1c4f8ef01320ea88af568590ba33d87c90110f2a4c6de799b41e387"
	},
	{
		"id": "40b0c9c19645",
		"ts": "2026-12-27T21:51:32.508Z",
		"symbol": "SAIRI",
		"token": "0xde61878b0b21ce395266c44D4d548D1C72A3eB07",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 67700.85,
		"hash": "40b0c9c19645fa2762022ef33a44cadbd6d3fd09c99fefc35ffc47abfead432d"
	},
	{
		"id": "6c807f7e7b5b",
		"ts": "2026-12-27T21:51:32.730Z",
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
		"liquidityUsd": 7615649.68,
		"hash": "6c807f7e7b5bfcc01d2c38fa9d8a5ee5ce9c7fa2f6efc7a3d76671ff25948457"
	},
	{
		"id": "cd1f7440f300",
		"ts": "2026-12-27T21:51:32.960Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 849495.14,
		"hash": "cd1f7440f3001174a7cff1b6bd29f6dc04f9d0d691d9f0cbdff901af79bc06fb"
	},
	{
		"id": "e0a90a5ce4cd",
		"ts": "2026-12-27T21:51:33.194Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1688345.34,
		"hash": "e0a90a5ce4cdc12490aa08cb0c4a56ed11530253b7fbd06a1940478418367e85"
	},
	{
		"id": "92fdb3f54bc4",
		"ts": "2026-12-27T21:51:33.418Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 5599487.77,
		"hash": "92fdb3f54bc401627bd0c9abf8d886706b609cb7f51270d87fcce552daf8da8d"
	},
	{
		"id": "c1f43efde2b6",
		"ts": "2026-12-27T17:45:07.197Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72921163.12,
		"hash": "c1f43efde2b6751090d9cbfc9203f8831e8b04274b59b7be7017aa6ad085047c"
	},
	{
		"id": "4cb46cd8d9a6",
		"ts": "2026-12-27T17:45:07.823Z",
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
		"liquidityUsd": 26850952.43,
		"hash": "4cb46cd8d9a6f8865c332e59508bd0a4a9ec9a39da7198cef287c918f46dedfb"
	},
	{
		"id": "daebb5216fd5",
		"ts": "2026-12-27T17:45:08.057Z",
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
		"liquidityUsd": 281411.1,
		"hash": "daebb5216fd5aed7424c10413e15ac9ebad1e3d049b38b2dc4fd037ee620b064"
	},
	{
		"id": "f7560d04190f",
		"ts": "2026-12-27T17:45:08.466Z",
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
		"liquidityUsd": 2483999.36,
		"hash": "f7560d04190ffd8b80c9f8529366f997f4ba663d110955cd96ad979aeb239b65"
	},
	{
		"id": "2c86ad99c9c8",
		"ts": "2026-12-27T17:45:08.700Z",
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
		"liquidityUsd": 317721,
		"hash": "2c86ad99c9c83f6d9a05a2e76fa37a8326b9e90d751f4eafa9641c67dd6fbd47"
	},
	{
		"id": "1e9eca03b1be",
		"ts": "2026-12-27T17:45:08.935Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 711208.03,
		"hash": "1e9eca03b1be3f7fea5b6afbf1784dd44e81c6561212007b12202e1d451d2837"
	},
	{
		"id": "80eb49600031",
		"ts": "2026-12-27T17:45:09.165Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4479683.81,
		"hash": "80eb49600031795e8ee2f2bcb5fbd3eb35ec44597bf317db69b697f972cf35bb"
	},
	{
		"id": "fa250ac333b3",
		"ts": "2026-12-27T17:45:09.396Z",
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
		"liquidityUsd": 2507832.55,
		"hash": "fa250ac333b3ee0f07cea58ab178b467d76aa302128088f348d6df4698e7d229"
	},
	{
		"id": "0ed05a45e15b",
		"ts": "2026-12-27T17:45:09.628Z",
		"symbol": "SAIRI",
		"token": "0xde61878b0b21ce395266c44D4d548D1C72A3eB07",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 72335.57,
		"hash": "0ed05a45e15baf8bdda37eb98f77dd84f8b207c7378578425d96ca14bb440415"
	},
	{
		"id": "69c62acfa6c7",
		"ts": "2026-12-27T17:45:09.855Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 880995.73,
		"hash": "69c62acfa6c72df818e742626673b5bfad325e556c4cfea18a1256b2af8a980e"
	},
	{
		"id": "43178cb8f2f2",
		"ts": "2026-12-27T17:45:10.068Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 263661.98,
		"hash": "43178cb8f2f2066e8857a44023ab14b7383d12a30611a2bbbc053288a4c17268"
	},
	{
		"id": "5950f67a75c8",
		"ts": "2026-12-27T17:45:10.283Z",
		"symbol": "BNKR",
		"token": "0x22aF33FE49fD1Fa80c7149773dDe5890D3c76F3b",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1147181.28,
		"hash": "5950f67a75c84704e4866191340cdf1c9dbf0939f6aaa0a9b20be970acb12153"
	},
	{
		"id": "229195d8713d",
		"ts": "2026-12-27T17:45:10.498Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1685294.1,
		"hash": "229195d8713db94e6e43b2b966d18e80d1c66acd5733213ad3f100d78f424bdd"
	},
	{
		"id": "086d08457d94",
		"ts": "2026-12-27T17:45:10.712Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2160095.24,
		"hash": "086d08457d946ead0227f088211d307ccc72aea9ac7dab8f2380320af07b66f9"
	},
	{
		"id": "15a5bb504169",
		"ts": "2026-12-27T17:45:10.930Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 614781.54,
		"hash": "15a5bb50416908762ee1ed1195b564fb824faca94e871f4a81da3f672e03a180"
	},
	{
		"id": "73867b7f7163",
		"ts": "2026-12-27T17:45:11.148Z",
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
		"liquidityUsd": 866494.64,
		"hash": "73867b7f71636876fd539313a1803d405276440c9c16b79827426494036eec13"
	},
	{
		"id": "05173fc6dba7",
		"ts": "2026-12-27T17:45:11.362Z",
		"symbol": "MIGGLES",
		"token": "0xB1a03EdA10342529bBF8EB700a06C60441fEf25d",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 277400.88,
		"hash": "05173fc6dba75a62fa72c00de03783a29c994d5d96b7d75ffc8e7285d6ed67a7"
	},
	{
		"id": "9c3827661791",
		"ts": "2026-12-27T17:45:11.578Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 851626.43,
		"hash": "9c3827661791dd0d83b3232704431078d77e7e9785b649f88cfa9b8257f02425"
	},
	{
		"id": "833972dcb0a6",
		"ts": "2026-12-27T17:45:11.791Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 6302670.05,
		"hash": "833972dcb0a69b5df89aa25f801eb65fe95704d21624adc3af822edadbe621fc"
	},
	{
		"id": "0cb59be64024",
		"ts": "2026-12-27T11:34:17.055Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72825751.95,
		"hash": "0cb59be64024033c3de2ca2020558aee0ccc9fbf48e50d42735c308343468685"
	},
	{
		"id": "98794d28abd4",
		"ts": "2026-12-27T11:34:17.309Z",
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
		"liquidityUsd": 26729336.93,
		"hash": "98794d28abd496d6937bfe73327271faefa54ccff42789868b8e708ee733154b"
	},
	{
		"id": "5c2f37b1412a",
		"ts": "2026-12-27T11:34:17.566Z",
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
		"liquidityUsd": 283820.97,
		"hash": "5c2f37b1412ab19d1c40abea11fc64d589a0a1aa6550798a0e11af35eba462db"
	},
	{
		"id": "1e14b6e88588",
		"ts": "2026-12-27T11:34:17.812Z",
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
		"liquidityUsd": 2466246.18,
		"hash": "1e14b6e885883ee16a6928dbd6b143c74f38cdaa65f6c547436cf3a0f8c4212d"
	},
	{
		"id": "9302fe241a70",
		"ts": "2026-12-27T11:34:18.130Z",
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
		"liquidityUsd": 316644.3,
		"hash": "9302fe241a70666ab3317e61dde286aafa879ca6f3918cb2a63d6c2b10cd41c1"
	},
	{
		"id": "eb223ded49c8",
		"ts": "2026-12-27T11:34:18.377Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 708910.87,
		"hash": "eb223ded49c806b78712c0bb76818839d5a765c9f29d7162886ae0c77f811ebc"
	},
	{
		"id": "266a16dfe6fe",
		"ts": "2026-12-27T11:34:18.666Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4546331.54,
		"hash": "266a16dfe6fe5845da75bc128aaf85165b9036d8923f7352dc1c3a3d73dc26fd"
	},
	{
		"id": "07495360b93a",
		"ts": "2026-12-27T11:34:18.914Z",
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
		"liquidityUsd": 2604860.4,
		"hash": "07495360b93ae7f95cc6e8424dbff2cad4a327c70174ebd3a8eca0a3291f6f42"
	},
	{
		"id": "dd00ed73cc87",
		"ts": "2026-12-27T11:34:19.160Z",
		"symbol": "SAIRI",
		"token": "0xde61878b0b21ce395266c44D4d548D1C72A3eB07",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 74936.74,
		"hash": "dd00ed73cc874d28fe2d77e3ad9faa93649aee9ffb88370d56d8ad4623c838ef"
	},
	{
		"id": "d909e4b3f534",
		"ts": "2026-12-27T11:34:19.413Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 259943.89,
		"hash": "d909e4b3f53450ddfbb32355f2e00b0d06743b6d1f8e8aa7b3d454eeb1aeb757"
	},
	{
		"id": "a719973dcd44",
		"ts": "2026-12-27T11:34:19.643Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1658678.08,
		"hash": "a719973dcd440de6e569948a5a4c043ddf054ca46c9e75e0f92af9fbec89cfa3"
	},
	{
		"id": "3f7941ae75d2",
		"ts": "2026-12-27T11:34:19.871Z",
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
		"liquidityUsd": 861118.66,
		"hash": "3f7941ae75d2fe9f66b050943ec4f744c3783f93a84136a267b3546b0e9f95a3"
	},
	{
		"id": "70bd76cba8b0",
		"ts": "2026-12-27T11:34:20.111Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 625980.79,
		"hash": "70bd76cba8b0c03c99bb65ef5b3e6ba54f29c7226ccde6f0b9752a77ce69b081"
	},
	{
		"id": "290116e162d1",
		"ts": "2026-12-27T11:34:20.342Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2175243.2,
		"hash": "290116e162d1e8c0fbf00c32acbd3dcac2c96fa9b66db828859452c284c9a7d6"
	},
	{
		"id": "fbca64b79d12",
		"ts": "2026-12-27T11:34:20.570Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4745581.74,
		"hash": "fbca64b79d121edc05d8449a7133a3ec0035c5b6bba2a00008c61ae855e28331"
	},
	{
		"id": "08f9993c5d15",
		"ts": "2026-12-27T11:34:20.809Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 845206.45,
		"hash": "08f9993c5d15d3a526eee143bebff5182adbaa6957b3f93425a1e485ff331b99"
	},
	{
		"id": "105f836e6f0c",
		"ts": "2026-12-27T11:34:21.040Z",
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
		"liquidityUsd": 7692199.09,
		"hash": "105f836e6f0c7c9f3271cc3293b0cd200938b6bc22b8bc3b8427d9ef178f8302"
	},
	{
		"id": "e601074f79ea",
		"ts": "2026-12-27T11:34:21.270Z",
		"symbol": "OVPP",
		"token": "0x8C0d3ADCF8Ce094E1aE437557Ec90A6374dC9BDD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 201180.68,
		"hash": "e601074f79ea15d17946ea5e4941ad9b6b60103b99f2c6fddacbaa1bc74c63ca"
	},
	{
		"id": "fc7deb58b282",
		"ts": "2026-12-27T11:34:21.500Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 860140.14,
		"hash": "fc7deb58b28228423be29728a8e4ca90d6d69044190250639c1c7a10d0982557"
	},
	{
		"id": "ccac026c347b",
		"ts": "2026-12-27T11:34:21.729Z",
		"symbol": "O",
		"token": "0x182FA643E5f29d5EcA75e7b9CF9336A3fe4620b2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 50486.47,
		"hash": "ccac026c347b39aed85850467eb3156630ab0b498e906161d2d0b2ad966d0fc7"
	},
	{
		"id": "a326a1880d8c",
		"ts": "2026-12-27T04:06:32.117Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72345466.52,
		"hash": "a326a1880d8cc6c41c69ad0d6dc14f304d56da0f41159bc7776e981920e1b88d"
	},
	{
		"id": "224dde30e63d",
		"ts": "2026-12-27T04:06:32.354Z",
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
		"liquidityUsd": 26503261.74,
		"hash": "224dde30e63d9ddeaaf85c4709ecdd65f43939039b90950d18d3e829034abc60"
	}
]
