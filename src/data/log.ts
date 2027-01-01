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
	"updatedAt": "2027-01-01T01:10:10.280Z",
	"tokensScored": 25550,
	"verdictsIssued": 25550,
	"safe": 21654,
	"risky": 1792,
	"likelyRug": 2104,
	"ticks": 1424
}

export const verdicts: AgentVerdict[] = [
	{
		"id": "878db9659458",
		"ts": "2027-01-01T01:10:05.051Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 73518796.77,
		"hash": "878db9659458e36f7c5ccacc0441fa3f3c756d6ece95033c60ff369b4c63fe5a"
	},
	{
		"id": "864852da867e",
		"ts": "2027-01-01T01:10:05.369Z",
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
		"liquidityUsd": 26376294.8,
		"hash": "864852da867e1a254f68345e6d59bc7f1610c3defd32c55ba25b8c644555c09b"
	},
	{
		"id": "e4943234ffc1",
		"ts": "2027-01-01T01:10:05.731Z",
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
		"liquidityUsd": 267604.94,
		"hash": "e4943234ffc1beda91b9f251f2bbac906d7c7c6ffe07113afa3152a19cbcd15c"
	},
	{
		"id": "44fc278e7286",
		"ts": "2027-01-01T01:10:06.088Z",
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
		"liquidityUsd": 2414748.56,
		"hash": "44fc278e72863758868c9d3918868cb4f94b4a1ac763fec4a3a543333d9d5906"
	},
	{
		"id": "8c1152e5f9b3",
		"ts": "2027-01-01T01:10:06.320Z",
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
		"liquidityUsd": 214874.88,
		"hash": "8c1152e5f9b3d621b5071061bd35407957f60a9f69a1b53023bf9923974d3cc2"
	},
	{
		"id": "f42afc2e0b3b",
		"ts": "2027-01-01T01:10:06.555Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 692665.21,
		"hash": "f42afc2e0b3b7966d7aece8ed4e461579c8552990b4d457de7282e50d121cabe"
	},
	{
		"id": "e598d4695418",
		"ts": "2027-01-01T01:10:06.753Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4457872.95,
		"hash": "e598d46954187445adc63325b593830015eacf45acde4e4d9f2e9a51df6dbfe3"
	},
	{
		"id": "319ff0624493",
		"ts": "2027-01-01T01:10:07.101Z",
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
		"liquidityUsd": 2306150.78,
		"hash": "319ff0624493f645acb4e17539a92ec095151cebf92a267800f7cee13677fda5"
	},
	{
		"id": "9aba739cdc80",
		"ts": "2027-01-01T01:10:07.337Z",
		"symbol": "ICNT",
		"token": "0xE0Cd4cAcDdcBF4f36e845407CE53E87717b6601d",
		"score": 0,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 1,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 133569.68,
		"hash": "9aba739cdc8099f45d1a8a4a9deabfa5d9fc51929e8ecfaa5452e6f0d5d82655"
	},
	{
		"id": "4dee36fd8695",
		"ts": "2027-01-01T01:10:07.597Z",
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
		"liquidityUsd": 423011.02,
		"hash": "4dee36fd8695739d5817479a8fd32eac99bfdbe2eeb2cb8d4610cdebaf4cb300"
	},
	{
		"id": "44456f73f344",
		"ts": "2027-01-01T01:10:07.903Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 843199.96,
		"hash": "44456f73f344f514fa92bb5bbb7420cd0654716b8d17da6f2c8a7aae1101a189"
	},
	{
		"id": "49b4ccac4568",
		"ts": "2027-01-01T01:10:08.137Z",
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
		"liquidityUsd": 7909759.32,
		"hash": "49b4ccac4568f1e7a6b3bb3779602bd834257f0f8c28c04a7196cf4218223134"
	},
	{
		"id": "163db2e763a4",
		"ts": "2027-01-01T01:10:08.494Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2091725.69,
		"hash": "163db2e763a4ddf5a0e4ff745bb3a1f80caca0b94a4b96bbedddbd8a7d9498c3"
	},
	{
		"id": "28b58f982fe2",
		"ts": "2027-01-01T01:10:08.916Z",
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
		"liquidityUsd": 36026.69,
		"hash": "28b58f982fe2d72d756498e9f721d4422a77d3d910437fbd4f945f00763a46ed"
	},
	{
		"id": "e8a7ffd6b84a",
		"ts": "2027-01-01T01:10:09.141Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 217499.09,
		"hash": "e8a7ffd6b84ac198c3d0d343ebd472b816609fae7cc2f2bbf3ac68a4b5cd06e7"
	},
	{
		"id": "f34cfd80b81b",
		"ts": "2027-01-01T01:10:09.556Z",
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
		"liquidityUsd": 260426.13,
		"hash": "f34cfd80b81b7d4bef62e55762e1d95460f127dc18cb97e4d9aca110f28a44b7"
	},
	{
		"id": "f7e994ccf749",
		"ts": "2027-01-01T01:10:09.827Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1893114.58,
		"hash": "f7e994ccf7499446fc9df9c4fe582d58a554c2ce9b0d79716093b388a75493b1"
	},
	{
		"id": "3e3034ac994f",
		"ts": "2027-01-01T01:10:10.040Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 216573.9,
		"hash": "3e3034ac994f854c2ff2c14e0559d48251912fb591de72eddf03bd9d1fb42cd4"
	},
	{
		"id": "c815def18167",
		"ts": "2027-01-01T01:10:10.280Z",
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
		"liquidityUsd": 1369511.3,
		"hash": "c815def181675c1037cb69d8c7e9325b971822c9db46d47c4fc569d72821fc55"
	},
	{
		"id": "26226cff3ae2",
		"ts": "2026-12-31T19:28:14.967Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72995391.16,
		"hash": "26226cff3ae27cd7ebdafc600634fc21296dcf9cb74599c47e11f8c23d194a10"
	},
	{
		"id": "b9d1171e15e1",
		"ts": "2026-12-31T19:28:15.494Z",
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
		"liquidityUsd": 26243639.63,
		"hash": "b9d1171e15e198a85f98999fa4af4a3ec2ee023d5af3be11d21808522a554670"
	},
	{
		"id": "240b72c6508d",
		"ts": "2026-12-31T19:28:15.751Z",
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
		"liquidityUsd": 268826.06,
		"hash": "240b72c6508d4c5d11f1d941342bc8a04ee830516209eb3bc114c19b216f3ba5"
	},
	{
		"id": "964ecd92b7fa",
		"ts": "2026-12-31T19:28:16.024Z",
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
		"liquidityUsd": 2427086.42,
		"hash": "964ecd92b7faf2934e28a1543a2d8657eb7aeb69611b7dfce7c9ce1eb2855c63"
	},
	{
		"id": "f1176b816104",
		"ts": "2026-12-31T19:28:16.275Z",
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
		"liquidityUsd": 215916.44,
		"hash": "f1176b8161046c541b1919b919bf44fa7d2330230eef30e70b2905fb581d127a"
	},
	{
		"id": "a7d7d8032fa3",
		"ts": "2026-12-31T19:28:16.519Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 685253.9,
		"hash": "a7d7d8032fa3b17508a3e658ead9a892b505fb96fb22fe0aef3e6c0b478bee88"
	},
	{
		"id": "6ab7fed2f87d",
		"ts": "2026-12-31T19:28:16.793Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 3299880.36,
		"hash": "6ab7fed2f87d8336e9f6a09777cde13fec6bf24994b15b3c963e320cc4c38e95"
	},
	{
		"id": "69e25d31a242",
		"ts": "2026-12-31T19:28:17.063Z",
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
		"liquidityUsd": 2641097.17,
		"hash": "69e25d31a242933414c6da676d11a40a9b33cde33139500caa9591b61f7b77ba"
	},
	{
		"id": "672384ea843f",
		"ts": "2026-12-31T19:28:17.356Z",
		"symbol": "ICNT",
		"token": "0xE0Cd4cAcDdcBF4f36e845407CE53E87717b6601d",
		"score": 0,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 1,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 131824.9,
		"hash": "672384ea843fb3948ed9bc9cd5b3d98b43eae804194e0f0ac84c7756dcd215b8"
	},
	{
		"id": "7ed62b640639",
		"ts": "2026-12-31T19:28:17.606Z",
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
		"liquidityUsd": 396697.8,
		"hash": "7ed62b64063925dc5289b352acf2a8fa463844a4a0f7b80f6fe22054c38a8375"
	},
	{
		"id": "d9e304178f2d",
		"ts": "2026-12-31T19:28:17.840Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 826146.6,
		"hash": "d9e304178f2ddf2714a470a506c299861efc9d7b2db3315be6c269d219d52efd"
	},
	{
		"id": "d984360a14db",
		"ts": "2026-12-31T19:28:18.095Z",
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
		"liquidityUsd": 7880052.01,
		"hash": "d984360a14db4101576b77de41af076d4c538ded6cc7fb46a030b8958061557c"
	},
	{
		"id": "3b891bad46de",
		"ts": "2026-12-31T19:28:18.332Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1601320.26,
		"hash": "3b891bad46de8497d21d998ad7a52b7c3efda240f29378d94ef901115d2f907d"
	},
	{
		"id": "1166e5f68ec8",
		"ts": "2026-12-31T19:28:18.565Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1886113.66,
		"hash": "1166e5f68ec8aa98f7b5e716527273ea4784697a9aa76120dc9a75aaaf99f5dc"
	},
	{
		"id": "d99e1e3f807d",
		"ts": "2026-12-31T19:28:18.820Z",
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
		"liquidityUsd": 1368209.2,
		"hash": "d99e1e3f807da6d118858c159da88e41be9c89a4c4528a4f728d522a06653a12"
	},
	{
		"id": "42ddf4ec0290",
		"ts": "2026-12-31T19:28:19.059Z",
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
		"liquidityUsd": 256160.19,
		"hash": "42ddf4ec02907fb619f5e699e07327c2e41fe7d7a810e30f37ce07828ec15d0a"
	},
	{
		"id": "aab991a76073",
		"ts": "2026-12-31T19:28:19.288Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 213824.95,
		"hash": "aab991a7607377c941cdef4f0620905467952013f22994e7803825c85ffe8b32"
	},
	{
		"id": "026381c3c3c6",
		"ts": "2026-12-31T19:28:19.544Z",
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
		"liquidityUsd": 35908.14,
		"hash": "026381c3c3c645a1a50c9bdb8041a61b613e396a57627ca3d07b4076aae3a260"
	},
	{
		"id": "5ee1620529c8",
		"ts": "2026-12-31T19:28:19.774Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 212448.03,
		"hash": "5ee1620529c8ae5210699cf0bb439d2483a3e7a999d229d73de9f7cff70454e3"
	},
	{
		"id": "6de3105a268f",
		"ts": "2026-12-31T11:53:57.864Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 74926502.54,
		"hash": "6de3105a268f2eac42ea2f9522799228543296c8df9f7ab92dcfad66ca442600"
	},
	{
		"id": "94bcf22f7154",
		"ts": "2026-12-31T11:53:58.116Z",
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
		"liquidityUsd": 27238784.44,
		"hash": "94bcf22f7154ab2c5cd5abfe0ef81390e01e6b00c1ba3575b06b4c8ea3bb71f5"
	},
	{
		"id": "38fd8f495fe7",
		"ts": "2026-12-31T11:53:58.366Z",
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
		"liquidityUsd": 275303.71,
		"hash": "38fd8f495fe7fac7c4355290780645b97e95aecec37711d41ec2cebd2c06eedc"
	},
	{
		"id": "0d331bd61ca6",
		"ts": "2026-12-31T11:53:58.607Z",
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
		"liquidityUsd": 2576495.55,
		"hash": "0d331bd61ca6d9c8a6e5a3de06357654758add92c24151a4210f49c6e06acdca"
	},
	{
		"id": "047b9fb8e5f9",
		"ts": "2026-12-31T11:53:58.864Z",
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
		"liquidityUsd": 230721.89,
		"hash": "047b9fb8e5f9e80bedc55d2807aed52de900e143d249dd5e7ec1193a42c85ed0"
	},
	{
		"id": "2950d4b7473a",
		"ts": "2026-12-31T11:53:59.121Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 714998.25,
		"hash": "2950d4b7473acc34464089f0f05686087dfef644ccf70cf61c60891cba55939d"
	},
	{
		"id": "1a4658b59432",
		"ts": "2026-12-31T11:53:59.440Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4429851.7,
		"hash": "1a4658b594328f5a616289eebd8918816e8f1996bdd9b86bb1dc2e01237fb1d3"
	},
	{
		"id": "def77fb47664",
		"ts": "2026-12-31T11:53:59.682Z",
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
		"liquidityUsd": 2727402.12,
		"hash": "def77fb47664c8b116011caa9becaafc21aa4c619aa83deede6a4562ff855e0b"
	},
	{
		"id": "be5138789679",
		"ts": "2026-12-31T11:53:59.926Z",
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
		"liquidityUsd": 170576.97,
		"hash": "be513878967981540ec06f9ed042e1811b15b2ef464db0cb731df3ddb6ecdcc9"
	},
	{
		"id": "50bf394a62d3",
		"ts": "2026-12-31T11:54:00.254Z",
		"symbol": "ICNT",
		"token": "0xE0Cd4cAcDdcBF4f36e845407CE53E87717b6601d",
		"score": 0,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 1,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"elevated_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 131061.3,
		"hash": "50bf394a62d349b4d49abcd51b180cc87287256f637549c841af00f7f2a71d4d"
	},
	{
		"id": "a0728f32cdf6",
		"ts": "2026-12-31T11:54:00.509Z",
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
		"liquidityUsd": 8159344.39,
		"hash": "a0728f32cdf615a3eefe50d22f560bff33110532bc3eb2d9136af523390a342f"
	},
	{
		"id": "57deb5945d1c",
		"ts": "2026-12-31T11:54:00.799Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 864652.05,
		"hash": "57deb5945d1ca4a97b6857d63386344b9c12ac8959b3b269566cc7bcc7efc9a3"
	},
	{
		"id": "9de9d6d910ce",
		"ts": "2026-12-31T11:54:01.144Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 2298572.59,
		"hash": "9de9d6d910cec0962589f0c63893b1b75daa37f50fbfd6c248bd3e3c52f59dc6"
	},
	{
		"id": "1bd482868521",
		"ts": "2026-12-31T11:54:01.386Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 1978974.98,
		"hash": "1bd482868521ea27481226c9ddc751412e32838665321e78b207e2fe0ccfcbb8"
	},
	{
		"id": "de13faca6bb7",
		"ts": "2026-12-31T11:54:01.643Z",
		"symbol": "TRUST",
		"token": "0x6cd905dF2Ed214b22e0d48FF17CD4200C1C6d8A3",
		"score": 12,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.76,
		"flags": [
			"volume_liquidity_anomaly",
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 109287.23,
		"hash": "de13faca6bb76bc220aeee4541cdd2e653ca9cbbf6e6c2dcb1af2bb50d54fdcc"
	},
	{
		"id": "14daa7670113",
		"ts": "2026-12-31T11:54:01.878Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 229817.1,
		"hash": "14daa7670113b21bde48d4344aeaca929470a620c4f40621f9d07e4101231550"
	},
	{
		"id": "d3e6ba0579fa",
		"ts": "2026-12-31T11:54:02.135Z",
		"symbol": "MIGGLES",
		"token": "0xB1a03EdA10342529bBF8EB700a06C60441fEf25d",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 290245.65,
		"hash": "d3e6ba0579fa328408e18b377c747492414e1309f63046fb4da202ff83358322"
	},
	{
		"id": "070e8632e7db",
		"ts": "2026-12-31T11:54:02.547Z",
		"symbol": "TIBBIR",
		"token": "0xA4A2E2ca3fBfE21aed83471D28b6f65A233C6e00",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 1451728.53,
		"hash": "070e8632e7dba31f63439e9f1d2f3067521b5e09abff6e5399f77c122dd64f0a"
	},
	{
		"id": "540be0e74d47",
		"ts": "2026-12-31T11:54:02.783Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 216765.26,
		"hash": "540be0e74d474ae4e1e6175fe5450a8fcd07876d2a98684bef76f55a739741ed"
	},
	{
		"id": "9b7611eaacff",
		"ts": "2026-12-31T03:23:20.295Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 74843660.55,
		"hash": "9b7611eaacff8aaa410c19c25662f7dc3eeefa7f96bbca311bbba735c4b44dc1"
	},
	{
		"id": "f4d4bc7f08b0",
		"ts": "2026-12-31T03:23:21.032Z",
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
		"liquidityUsd": 27191322.24,
		"hash": "f4d4bc7f08b09e1be4cd2335f997fa7c45c020fa1e111e754f5fae02e6c3580a"
	},
	{
		"id": "e3ce202b7fbc",
		"ts": "2026-12-31T03:23:21.300Z",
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
		"liquidityUsd": 280693.73,
		"hash": "e3ce202b7fbc7486d8f529945c0b0522146986139ffcb91a664ddd6807521d2f"
	},
	{
		"id": "72e7717c041c",
		"ts": "2026-12-31T03:23:21.576Z",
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
		"liquidityUsd": 2496953.12,
		"hash": "72e7717c041c5d86b60cedd443cef8b23438d92ad4e8e3ec7e6ce3c37d30c5b5"
	},
	{
		"id": "7da94d87381f",
		"ts": "2026-12-31T03:23:21.969Z",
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
		"liquidityUsd": 234402.75,
		"hash": "7da94d87381f53873904780f641b0eda335363d5a5c6f0186aacf4010ec4e929"
	},
	{
		"id": "8a111f1bb639",
		"ts": "2026-12-31T03:23:22.227Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 714853.13,
		"hash": "8a111f1bb6398da8514488ed524e1332042887a8e123d037d5b9c904b506a782"
	},
	{
		"id": "b544d7fb4bc6",
		"ts": "2026-12-31T03:23:22.488Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 3379253.47,
		"hash": "b544d7fb4bc6545f497420156e81b219e83e419018e77951dde4f06b548edf4e"
	},
	{
		"id": "70384cdfb6b9",
		"ts": "2026-12-31T03:23:22.749Z",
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
		"liquidityUsd": 2604452.87,
		"hash": "70384cdfb6b9236fc6ef91f3ec022d60d39ba90a2b54175cac616e966b886e20"
	},
	{
		"id": "7472294e29cb",
		"ts": "2026-12-31T03:23:23.027Z",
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
		"liquidityUsd": 173169.33,
		"hash": "7472294e29cbab6a5a59db8abcaf5f01c0166283d1b056f2b84de8c2ce130267"
	},
	{
		"id": "94f328cf02a4",
		"ts": "2026-12-31T03:23:23.306Z",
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
		"liquidityUsd": 139032.49,
		"hash": "94f328cf02a4743b419ebfa55fa3f401f3cd1cba413873dcf0a7766bcb762aed"
	},
	{
		"id": "16f813d0f1d7",
		"ts": "2026-12-31T03:23:23.560Z",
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
		"liquidityUsd": 8138201.72,
		"hash": "16f813d0f1d7ff661795543545cc029611221a8c42de15cdcb5dd8e010dda8f6"
	},
	{
		"id": "eaf36a2a99dc",
		"ts": "2026-12-31T03:23:23.815Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 869850.96,
		"hash": "eaf36a2a99dcc4ba4ddcb6e01f5c1ff5a718fcef1d11fdf3ad11ecc9501e568d"
	},
	{
		"id": "df87e8c18e9b",
		"ts": "2026-12-31T03:23:24.060Z",
		"symbol": "TRUST",
		"token": "0x6cd905dF2Ed214b22e0d48FF17CD4200C1C6d8A3",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 104335.28,
		"hash": "df87e8c18e9b8fb09525bd91850309b056f09314f005d969fac288f52a5599fe"
	},
	{
		"id": "73f2b94505ba",
		"ts": "2026-12-31T03:23:24.312Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1985889.84,
		"hash": "73f2b94505badb5c4c09991d1cafa7ccb76c1637fba65875873bf19d2155bddc"
	},
	{
		"id": "103d93748f6a",
		"ts": "2026-12-31T03:23:24.558Z",
		"symbol": "MIGGLES",
		"token": "0xB1a03EdA10342529bBF8EB700a06C60441fEf25d",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 296655.18,
		"hash": "103d93748f6a9498426963793feab6dac23367870a63f371b5a0ae63fd1f4df6"
	},
	{
		"id": "7351ca9f648f",
		"ts": "2026-12-31T03:23:24.803Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 215041.4,
		"hash": "7351ca9f648f5470fa6681b8d6c9affc5a7bc5519d833973d000ea7e6ccdd1da"
	},
	{
		"id": "4cd947e7d7a8",
		"ts": "2026-12-31T03:23:25.050Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3511811.13,
		"hash": "4cd947e7d7a8abcf2b2275808f7c5528be90abfd0be3cd261fe616874c275298"
	},
	{
		"id": "afcd60ca545d",
		"ts": "2026-12-31T03:23:25.295Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 218222.21,
		"hash": "afcd60ca545d963e39ed5c3d3e65fe39a6dc75e94aeb4affcb0f2a8a9b92349f"
	},
	{
		"id": "912e36997899",
		"ts": "2026-12-31T03:23:25.564Z",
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
		"liquidityUsd": 1454825.28,
		"hash": "912e3699789998587e0cd208e887626da511fbbefcf012ede24bf12bbc8f75d8"
	},
	{
		"id": "5d70a29f70cd",
		"ts": "2026-12-30T22:39:59.416Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72727422.58,
		"hash": "5d70a29f70cda7c389d26a1dd753f656ddce8d3d2bb4ed069483070e1bc05d75"
	},
	{
		"id": "87e682b4bbe5",
		"ts": "2026-12-30T22:39:59.887Z",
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
		"liquidityUsd": 27160539.08,
		"hash": "87e682b4bbe5d5a2fc089cc741216b71e1a21b82ac9127c767e8910ae25aaa67"
	},
	{
		"id": "6c7ba9477a77",
		"ts": "2026-12-30T22:40:00.137Z",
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
		"liquidityUsd": 267286.7,
		"hash": "6c7ba9477a772c6542f19187543bfbd314bf5aa245e34cfc5b24aee4219ece88"
	},
	{
		"id": "014a83ddc392",
		"ts": "2026-12-30T22:40:00.386Z",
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
		"liquidityUsd": 2436649.51,
		"hash": "014a83ddc39205c61c8a3a3d9863889dead230cfbf778b81c9b01e6b3a24a5ba"
	},
	{
		"id": "12997a3df6a3",
		"ts": "2026-12-30T22:40:00.645Z",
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
		"liquidityUsd": 293845.41,
		"hash": "12997a3df6a3c04be8ac12fcc6d30bbc7f1c474e655079e5f630dca18cf3326d"
	},
	{
		"id": "c70b65f5bd48",
		"ts": "2026-12-30T22:40:00.964Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 683929.59,
		"hash": "c70b65f5bd482fa01f2b0788a924fbdc0ef005ed478c7f252dc3577d6f302f47"
	},
	{
		"id": "cbbc8b967bce",
		"ts": "2026-12-30T22:40:01.223Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4341004.2,
		"hash": "cbbc8b967bce805505eaa92d5a764eccfc488a722c6cbaeab790577c97aaefb8"
	},
	{
		"id": "f2dae0cab51a",
		"ts": "2026-12-30T22:40:01.911Z",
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
		"liquidityUsd": 2507510.24,
		"hash": "f2dae0cab51afc670164c3857588f4a810eb9d762e7c64cb512f8f85cd253c2c"
	},
	{
		"id": "a1b4876d93d4",
		"ts": "2026-12-30T22:40:02.216Z",
		"symbol": "TRUST",
		"token": "0x6cd905dF2Ed214b22e0d48FF17CD4200C1C6d8A3",
		"score": 12,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.76,
		"flags": [
			"volume_liquidity_anomaly",
			"high_holder_concentration",
			"sim_honeypot"
		],
		"liquidityUsd": 103101.57,
		"hash": "a1b4876d93d48192726a59ee588b6df12d241e3cd633c8810282acb5cc4d9a8d"
	},
	{
		"id": "0f8482af558c",
		"ts": "2026-12-30T22:40:02.525Z",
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
		"liquidityUsd": 182894.37,
		"hash": "0f8482af558c546973bc450f745841f50280cf513e83c5234b4e87718d8494c5"
	},
	{
		"id": "5fb67ab8b44f",
		"ts": "2026-12-30T22:40:02.807Z",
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
		"liquidityUsd": 144463.66,
		"hash": "5fb67ab8b44f65bfbc6d7ddf4789af5ae5d7099d2b95ef0dc482a061ee03a4a0"
	},
	{
		"id": "e4628fe87771",
		"ts": "2026-12-30T22:40:03.280Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 82,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.64,
		"flags": [
			"volume_liquidity_anomaly",
			"high_holder_concentration"
		],
		"liquidityUsd": 219641.43,
		"hash": "e4628fe87771cd513d5380388d341229e7c4691a98969c55146e1a4a4bf1423f"
	},
	{
		"id": "397dcd7d0a47",
		"ts": "2026-12-30T22:40:03.567Z",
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
		"liquidityUsd": 8060331.07,
		"hash": "397dcd7d0a471ed1f19c3e014485f15d8d77eb074bb5efa9bf9ef5273b6332d3"
	},
	{
		"id": "744b8cc6a197",
		"ts": "2026-12-30T22:40:03.835Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 6078296.17,
		"hash": "744b8cc6a19752e62a83dbd63e7ece85a586bbf9a4c7a885e168062c2f285c85"
	},
	{
		"id": "92a00999cc4e",
		"ts": "2026-12-30T22:40:04.072Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1919722.91,
		"hash": "92a00999cc4ec095ca811c7229de85f09a64a59febaa881d2052fd1f8e3ffa31"
	},
	{
		"id": "6be1893cc13d",
		"ts": "2026-12-30T22:40:04.694Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 820169.19,
		"hash": "6be1893cc13d9a123aca936fa5f9d64080e6992580bd8b664319f5db733d0588"
	},
	{
		"id": "b10c978b68ca",
		"ts": "2026-12-30T22:40:04.931Z",
		"symbol": "MIGGLES",
		"token": "0xB1a03EdA10342529bBF8EB700a06C60441fEf25d",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 293161.34,
		"hash": "b10c978b68caa6cee490f331228a78f06dfb6d5b6c8ccfad1c0f8d36a90a0bed"
	},
	{
		"id": "0d12b8c8079e",
		"ts": "2026-12-30T22:40:05.229Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 218172.53,
		"hash": "0d12b8c8079eebcef7fca6ad818ad119020b8b7facfbb0cf5736f173c852d329"
	},
	{
		"id": "1a3d21df9993",
		"ts": "2026-12-30T22:40:05.463Z",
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
		"liquidityUsd": 542047.7,
		"hash": "1a3d21df9993e193a8eb6ddcdc086569bfb30facaf3e7641d2dcd696ff13c42a"
	},
	{
		"id": "9fddc613e9b4",
		"ts": "2026-12-30T08:57:24.799Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 72297671.4,
		"hash": "9fddc613e9b4ebe6f85ea9431416b15fbb11109d886a85e949b121e4450b8ebe"
	},
	{
		"id": "c79bb6f3b827",
		"ts": "2026-12-30T08:57:25.241Z",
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
		"liquidityUsd": 26774746.64,
		"hash": "c79bb6f3b8271321e08219310ea84ee3ae13fbeeddbdf31ded7ccc3f83d34825"
	},
	{
		"id": "0b854a0d3639",
		"ts": "2026-12-30T08:57:25.486Z",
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
		"liquidityUsd": 271864.27,
		"hash": "0b854a0d36396a913a2ecec5f44df1feac4d5023c762dcb9961c838ffa799852"
	},
	{
		"id": "dd8586ece85e",
		"ts": "2026-12-30T08:57:25.733Z",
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
		"liquidityUsd": 2418053.37,
		"hash": "dd8586ece85ebffd57c4885cedd6fa7d6f5adee084a194d37f70b33e9a56b4ea"
	},
	{
		"id": "8b7717a06ab0",
		"ts": "2026-12-30T08:57:26.213Z",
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
		"liquidityUsd": 304559.23,
		"hash": "8b7717a06ab078cdc94270fab3a7eb2db838300703821c164c879a794d965423"
	},
	{
		"id": "71758309ccb2",
		"ts": "2026-12-30T08:57:26.459Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 687698.01,
		"hash": "71758309ccb24ea7c5ffb2db966ce3efd63e38fc8b9b6a6ce30b6799b49ea57e"
	},
	{
		"id": "f2a50e33b944",
		"ts": "2026-12-30T08:57:26.701Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4389111.16,
		"hash": "f2a50e33b944fe87ab78a5dbc8bd739381bf46b96e2806c3705924fca1b04334"
	},
	{
		"id": "fe8b43c181d0",
		"ts": "2026-12-30T08:57:26.942Z",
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
		"liquidityUsd": 2633616.45,
		"hash": "fe8b43c181d0abdc8f0a63d1701eb604a0f384fd16082b02d66b01a53fc214ce"
	},
	{
		"id": "880acea0c3e3",
		"ts": "2026-12-30T08:57:27.174Z",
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
		"liquidityUsd": 129429.66,
		"hash": "880acea0c3e3a15246a52c3172569255daa1abe9b8ae0b9d4f1c8cd5189cea48"
	},
	{
		"id": "728cb097c254",
		"ts": "2026-12-30T08:57:27.413Z",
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
		"liquidityUsd": 152118.07,
		"hash": "728cb097c254b64023648251fb94531b0f8e3502848f32fd2eb7e356725ad735"
	},
	{
		"id": "ad58142ee298",
		"ts": "2026-12-30T08:57:27.639Z",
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
		"liquidityUsd": 226490.92,
		"hash": "ad58142ee29817e4277428387e98d53999e147630e0458de4f047453873b1be8"
	},
	{
		"id": "bfc84e6b834a",
		"ts": "2026-12-30T08:57:27.855Z",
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
		"liquidityUsd": 209834.17,
		"hash": "bfc84e6b834aca867ce39e4edc50c7cf22b4d6fe457d5d052d31605a2e8cc85b"
	},
	{
		"id": "8a288e80ff81",
		"ts": "2026-12-30T08:57:28.080Z",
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
		"liquidityUsd": 8052036.12,
		"hash": "8a288e80ff81c861208c5f46fbc09f6e460f71d4c527a0a0e084ce91e8754c6e"
	},
	{
		"id": "0c6526ec2bf2",
		"ts": "2026-12-30T08:57:28.315Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 220436.77,
		"hash": "0c6526ec2bf20f8b440fa66c94a9076813e055e9edafb58034e3ca629ea3a726"
	},
	{
		"id": "89dc79850d28",
		"ts": "2026-12-30T08:57:28.531Z",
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
		"liquidityUsd": 4389111.16,
		"hash": "89dc79850d289da739339c8ffd3d33af29c14e2306ba1ad52a5066045112c696"
	},
	{
		"id": "40e8f31f9edf",
		"ts": "2026-12-30T08:57:28.757Z",
		"symbol": "DOT",
		"token": "0x23A2847d772803f9EFC64B4277b782b06296FE51",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 326030.05,
		"hash": "40e8f31f9edfd4cd24f8a653a42651ebeb6369d818c37135fa5a4560db8ec119"
	},
	{
		"id": "80d8a8f34896",
		"ts": "2026-12-30T08:57:28.987Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1586421.35,
		"hash": "80d8a8f34896afda959c963bea43f22065b8afec7e266e0783ce137c525c3c94"
	},
	{
		"id": "33d5dcc4a244",
		"ts": "2026-12-30T08:57:29.204Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 650733.04,
		"hash": "33d5dcc4a244f9507f4e813f2529bf97abc4e53ff262da6909197af7d6f7c1aa"
	},
	{
		"id": "290288fce405",
		"ts": "2026-12-30T08:57:29.428Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 206698.27,
		"hash": "290288fce40592609b0cacd2d5c3c880725fd7066765a1ebac2b9c48b7bbe201"
	},
	{
		"id": "25dc6fa480fa",
		"ts": "2026-12-30T08:57:29.652Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1992123.05,
		"hash": "25dc6fa480fa543d542101bb664967df83a624d8211ec8f36fb216924e71b546"
	},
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
	}
]
