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
	"updatedAt": "2026-12-06T02:56:45.217Z",
	"tokensScored": 23997,
	"verdictsIssued": 23997,
	"safe": 20371,
	"risky": 1679,
	"likelyRug": 1947,
	"ticks": 1344
}

export const verdicts: AgentVerdict[] = [
	{
		"id": "2b91ce4f0750",
		"ts": "2026-12-06T02:56:41.437Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 69102427.84,
		"hash": "2b91ce4f0750f9c3add21ade0da2d1cf99653b35c34c98aea9dfed2af0827611"
	},
	{
		"id": "58cc87dfb269",
		"ts": "2026-12-06T02:56:41.661Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 17388343.32,
		"hash": "58cc87dfb26925e250e79d38d522cd2739cd1f9413798af01cd557bf05062336"
	},
	{
		"id": "fb16c1371ad4",
		"ts": "2026-12-06T02:56:41.954Z",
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
		"liquidityUsd": 268185.31,
		"hash": "fb16c1371ad420a7d2f718719e8acf9a98bb494a9b45c8cb07e1191bcabb8868"
	},
	{
		"id": "4a802bec1d72",
		"ts": "2026-12-06T02:56:42.194Z",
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
		"liquidityUsd": 2368417.86,
		"hash": "4a802bec1d7229048b605e1b4d4ff2c7bb74ac229a4285272d226ef10fd027ae"
	},
	{
		"id": "93d01c38b5a1",
		"ts": "2026-12-06T02:56:42.412Z",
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
		"liquidityUsd": 276103.66,
		"hash": "93d01c38b5a12b3750d24b9a83af5b685e32f832219d8e96175086708a1031c3"
	},
	{
		"id": "db893a5de454",
		"ts": "2026-12-06T02:56:42.643Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 654200.66,
		"hash": "db893a5de45480e7455cfdf8f0c2eb58fe0136687db87ad46e4865bbf60c6d73"
	},
	{
		"id": "86e921b81ad2",
		"ts": "2026-12-06T02:56:42.882Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 84635.09,
		"hash": "86e921b81ad24c161e6b13d0da83ae72e74d395bdf79323ce9c977599a838c5f"
	},
	{
		"id": "c5c49bee5446",
		"ts": "2026-12-06T02:56:43.120Z",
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
		"liquidityUsd": 889258.54,
		"hash": "c5c49bee5446e796513816904690c83055933a9a0f876a9da2be7acdcaa700fd"
	},
	{
		"id": "43699d93f1d9",
		"ts": "2026-12-06T02:56:43.343Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 1630292.83,
		"hash": "43699d93f1d91c443181ce522beca062e7a47acb2320b5f11d8c131b290819cd"
	},
	{
		"id": "5549808916f3",
		"ts": "2026-12-06T02:56:43.562Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 643740.05,
		"hash": "5549808916f34f3edc449d476453a3deb5070bb48ee163a54a5b3ce8f287cdc3"
	},
	{
		"id": "9c4d400d1416",
		"ts": "2026-12-06T02:56:43.766Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 624347.81,
		"hash": "9c4d400d1416f1ab12a5fd43e292e00ce97d7842d24c1e88b18a58c08b604534"
	},
	{
		"id": "15c8898cc490",
		"ts": "2026-12-06T02:56:43.989Z",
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
		"liquidityUsd": 6136578.28,
		"hash": "15c8898cc490ba8d789ba56756c3a2821cdf901d054e2c274f34992e738474f0"
	},
	{
		"id": "444933a63dc9",
		"ts": "2026-12-06T02:56:44.206Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 653174.92,
		"hash": "444933a63dc9309de1cfb32d8af2c025579e9730e803648b7b0f836e5bea248f"
	},
	{
		"id": "2d6a2877b40c",
		"ts": "2026-12-06T02:56:44.407Z",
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
		"liquidityUsd": 2092577.64,
		"hash": "2d6a2877b40cf2d735151ce7895461ae9601fbb545c89c991fa3e2a2dbd61a63"
	},
	{
		"id": "0e593cd42ccc",
		"ts": "2026-12-06T02:56:44.610Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2033705.11,
		"hash": "0e593cd42ccc45d5d591ca1c4f28f02e8875880705aa281fbe69d7391eacc184"
	},
	{
		"id": "120e9339380d",
		"ts": "2026-12-06T02:56:44.813Z",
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
		"liquidityUsd": 1352011.1,
		"hash": "120e9339380d1de518cec113533f0e845610dbf739e43f5cafb750e993d01923"
	},
	{
		"id": "4d340f6b2ec8",
		"ts": "2026-12-06T02:56:45.014Z",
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
		"liquidityUsd": 660328.32,
		"hash": "4d340f6b2ec855dd6d2938277a461cd35a1ef1209cef6021aed9cddb6ca0dc32"
	},
	{
		"id": "54b318c61eec",
		"ts": "2026-12-06T02:56:45.216Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2509977.64,
		"hash": "54b318c61eec4e3e1a1bff3727de3819a48b49cb0204ca7e7bc6f09b688184b4"
	},
	{
		"id": "ee50cb128c30",
		"ts": "2026-12-05T21:06:10.780Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 66594571.89,
		"hash": "ee50cb128c3021b50b320c7215bb4a8b86f38b34e57f538fe245c8607a2fce98"
	},
	{
		"id": "c2fb0ff49e38",
		"ts": "2026-12-05T21:06:11.006Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 20423385.59,
		"hash": "c2fb0ff49e38d3abc0d072cf30f8f454cc5939b7042b2a2cec9c399779a2dae4"
	},
	{
		"id": "7a86312aead5",
		"ts": "2026-12-05T21:06:11.230Z",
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
		"liquidityUsd": 253373.6,
		"hash": "7a86312aead5c3d16ada9fbf60fcc81b497908a065e4a982edc16f0f330026af"
	},
	{
		"id": "934fe6e3c3e2",
		"ts": "2026-12-05T21:06:11.457Z",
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
		"liquidityUsd": 2340760.35,
		"hash": "934fe6e3c3e23d2271adb13b9bf9ed45afe5d81f7641285519a182618f172444"
	},
	{
		"id": "fbb7977af4e9",
		"ts": "2026-12-05T21:06:11.682Z",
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
		"liquidityUsd": 268608.04,
		"hash": "fbb7977af4e9340bbd5901ec404c4be18174d0941ea3bc6608fa7b339d3978c9"
	},
	{
		"id": "1486b5fadcab",
		"ts": "2026-12-05T21:06:11.909Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 623715.55,
		"hash": "1486b5fadcab667851d512f86c0161bbf3c9b90864a72130c8f987bb0834292d"
	},
	{
		"id": "29a9530be993",
		"ts": "2026-12-05T21:06:12.150Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 84636.06,
		"hash": "29a9530be993736fa4113b23fa79cec2ab501ef9c797906101cd4a05afc3ccbd"
	},
	{
		"id": "a8f3bfaa3417",
		"ts": "2026-12-05T21:06:12.387Z",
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
		"liquidityUsd": 880067.26,
		"hash": "a8f3bfaa341787a197d9767f056e8b669a776993af3b461d5275c1942f0ec959"
	},
	{
		"id": "3ff5f0dea143",
		"ts": "2026-12-05T21:06:12.641Z",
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
		"liquidityUsd": 5998315.07,
		"hash": "3ff5f0dea1439b793bfde7fecb9241fb86786054badf8d439f95e2b53e5f79bf"
	},
	{
		"id": "2ad4d23995e8",
		"ts": "2026-12-05T21:06:12.865Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 628415.73,
		"hash": "2ad4d23995e8b00b404ad76eeafed8f07933b87f9d9e91989bc1c9271da44b41"
	},
	{
		"id": "792960448e3c",
		"ts": "2026-12-05T21:06:13.078Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 1312047.23,
		"hash": "792960448e3c66a92da4912fca4f27197f214b43c0b26e41bc514a043a9d4ebe"
	},
	{
		"id": "e8e8b3c88f94",
		"ts": "2026-12-05T21:06:13.328Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 614828.32,
		"hash": "e8e8b3c88f94edcbd724334b2a3b34480bd03798afc8dcd698738822aaf4e12f"
	},
	{
		"id": "a7a563727d66",
		"ts": "2026-12-05T21:06:13.572Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 617270.01,
		"hash": "a7a563727d668cf5ea5087cb83d9e5b999a85095dfe25f359992e23976c69b4e"
	},
	{
		"id": "9ea2927de719",
		"ts": "2026-12-05T21:06:13.779Z",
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
		"liquidityUsd": 2096100.59,
		"hash": "9ea2927de71908462c477ca342110f7e5f0115ac89348cd8d06917a0cc18593b"
	},
	{
		"id": "e4a3f04db443",
		"ts": "2026-12-05T21:06:14.010Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1957668.54,
		"hash": "e4a3f04db443f04c8c8d65c330523b5478092d11380d3a8736a4d94b654b1dc5"
	},
	{
		"id": "94b96b55836b",
		"ts": "2026-12-05T21:06:14.217Z",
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
		"liquidityUsd": 1292358.03,
		"hash": "94b96b55836bc2dbe9a021c75f903b01e30e5e3ed431fd574ba1291612be9148"
	},
	{
		"id": "b14a9f8d26ee",
		"ts": "2026-12-05T21:06:14.454Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2394260.51,
		"hash": "b14a9f8d26ee7713a3110278e2c75052f77573bfcddfa21141f9e65f804a7d19"
	},
	{
		"id": "63e60a691e46",
		"ts": "2026-12-05T21:06:14.912Z",
		"symbol": "MENTE",
		"token": "0x4CD9a847f39106E19A4E41Aea8a232E915C82aF5",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1032271.48,
		"hash": "63e60a691e4600db6d71ab9e041ded3b65bb21e5401d872c897660d62506ef80"
	},
	{
		"id": "108d5ebd26c2",
		"ts": "2026-12-05T12:53:42.260Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 66660517.93,
		"hash": "108d5ebd26c258ad270df30094c571b88af9b2d69acfbb858163888b568c14b9"
	},
	{
		"id": "55056895d054",
		"ts": "2026-12-05T12:53:42.734Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 19835120.82,
		"hash": "55056895d054d4488c888d8414d20367047d4eb9a5b66b90e269160180888919"
	},
	{
		"id": "993582f23972",
		"ts": "2026-12-05T12:53:43.005Z",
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
		"liquidityUsd": 267714.12,
		"hash": "993582f23972ce9c539f1008f64aba3376360b2b954ef2d5e1544d9a6b96be2e"
	},
	{
		"id": "f06e99022441",
		"ts": "2026-12-05T12:53:43.275Z",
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
		"liquidityUsd": 2305748.66,
		"hash": "f06e99022441a8aa97c302399b1422313f63d9c56019c4a8ad671395dff83414"
	},
	{
		"id": "c52056ec34e7",
		"ts": "2026-12-05T12:53:43.521Z",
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
		"liquidityUsd": 263343.36,
		"hash": "c52056ec34e7a6766555de1d321fb50cc758679b7d28f054900823d16fea2687"
	},
	{
		"id": "28d82f2c1f98",
		"ts": "2026-12-05T12:53:43.793Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 614075.6,
		"hash": "28d82f2c1f98b43d8afff61c48cf759d6834afbe865a21c04d8040a864d94bd3"
	},
	{
		"id": "df5b75e70ef3",
		"ts": "2026-12-05T12:53:44.102Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 84661.56,
		"hash": "df5b75e70ef358f7c0a2084e20567d6fc2453546929ae58d78da23135921f8ce"
	},
	{
		"id": "5fe05748ddb1",
		"ts": "2026-12-05T12:53:44.339Z",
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
		"liquidityUsd": 941492.34,
		"hash": "5fe05748ddb1d75dd045de9757ba52449dbc5a5b672902ae4fe48c1c192a0286"
	},
	{
		"id": "ff065bdce026",
		"ts": "2026-12-05T12:53:44.588Z",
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
		"liquidityUsd": 616461.15,
		"hash": "ff065bdce02689b6f0e5a61d24a358c69232dae2f2801f49eab4380a53ffc6d2"
	},
	{
		"id": "2ef6eef430bb",
		"ts": "2026-12-05T12:53:44.877Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 590697.59,
		"hash": "2ef6eef430bb34fdb5071b4d570c16f025a3df4675b3fdfdb13ac3b3c94236be"
	},
	{
		"id": "a5d4ecb96777",
		"ts": "2026-12-05T12:53:45.109Z",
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
		"liquidityUsd": 1739045.13,
		"hash": "a5d4ecb96777cafc5609bf792a8490a522c582b305d0c144afe25f6ef43028bb"
	},
	{
		"id": "dc7336922895",
		"ts": "2026-12-05T12:53:45.367Z",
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
		"liquidityUsd": 5782296.98,
		"hash": "dc7336922895e0a0d9dcc9f45d097f5c351e97a803802a38d41a155f6df45806"
	},
	{
		"id": "4e78c965ae05",
		"ts": "2026-12-05T12:53:45.625Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 633700.71,
		"hash": "4e78c965ae056196294d505a2d64ebe4898518d73f0e9947ded4c899812ffaff"
	},
	{
		"id": "1b726ce712a2",
		"ts": "2026-12-05T12:53:45.847Z",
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
		"liquidityUsd": 2107016.88,
		"hash": "1b726ce712a25b052badd4078505157357078dd3aa42a46d98cfb56ed9a280c3"
	},
	{
		"id": "97686d5aa7fe",
		"ts": "2026-12-05T12:53:46.102Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1917525.44,
		"hash": "97686d5aa7fe9a293b75bccbbb68cfb0c5ca74e0319ad134c0027dbd2a156754"
	},
	{
		"id": "788bb83f2786",
		"ts": "2026-12-05T12:53:46.358Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2328630.65,
		"hash": "788bb83f2786c672036ddb060452f94c867775bae2580284425ed017ca27c768"
	},
	{
		"id": "158467036bfb",
		"ts": "2026-12-05T12:53:46.583Z",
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
		"liquidityUsd": 656492.88,
		"hash": "158467036bfb9698ef1796492ff735344f083479fc7dfb1920432ec28c54193a"
	},
	{
		"id": "e79cb1e171e4",
		"ts": "2026-12-05T12:53:46.815Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 909580.32,
		"hash": "e79cb1e171e44894dd159a9f0ddae3bfaf2c2900561a713a6ec6f886d674db4f"
	},
	{
		"id": "c67f28538713",
		"ts": "2026-12-05T03:18:12.782Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 70954345.61,
		"hash": "c67f28538713fcf72e22bb1d4265ef6b48de7df0609e2898371c93677f4fac15"
	},
	{
		"id": "00640b96dd09",
		"ts": "2026-12-05T03:18:13.163Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 20730749.11,
		"hash": "00640b96dd09df5e92eeac615fc6430502ed6135187c154dbf008fb690b3a549"
	},
	{
		"id": "a47a4b31d938",
		"ts": "2026-12-05T03:18:13.414Z",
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
		"liquidityUsd": 274268.85,
		"hash": "a47a4b31d93872472d3c22d83f7e94d0122c9f7efa53c083d0d8899636b54c80"
	},
	{
		"id": "b7682d1f52c2",
		"ts": "2026-12-05T03:18:13.632Z",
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
		"liquidityUsd": 2425590.92,
		"hash": "b7682d1f52c2bb546425920bf99b121f9f442f44db679e9b59e1ef6015f01f42"
	},
	{
		"id": "04cb8d9b4d4a",
		"ts": "2026-12-05T03:18:13.855Z",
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
		"liquidityUsd": 280948.62,
		"hash": "04cb8d9b4d4a810286fb6dd5e7a4b51a0b1aeb1fd1da4b6536fe0465386905dc"
	},
	{
		"id": "33346096a4a1",
		"ts": "2026-12-05T03:18:14.068Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 632795.1,
		"hash": "33346096a4a1af79db3c38eab17823d7e64ae823239766c7c9c448f4d32a6e54"
	},
	{
		"id": "0e5842e1ed9d",
		"ts": "2026-12-05T03:18:14.295Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 84650.58,
		"hash": "0e5842e1ed9da63bb2581a46a180eda43283d95071f2adce3e1e62b6ac3ebad8"
	},
	{
		"id": "c6d27eeecece",
		"ts": "2026-12-05T03:18:14.525Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 776493.39,
		"hash": "c6d27eeecece1d3650d84560b9dc0012832b5af418cea629c646735f61db02f6"
	},
	{
		"id": "bbbf6a3564e8",
		"ts": "2026-12-05T03:18:14.811Z",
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
		"liquidityUsd": 609586,
		"hash": "bbbf6a3564e8a0df45ce7348af0d1c8dd532d0817529c88a43ee4b043bd87be5"
	},
	{
		"id": "8bfc4dff1cdd",
		"ts": "2026-12-05T03:18:15.028Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 613543.35,
		"hash": "8bfc4dff1cdd317ebcd8c23747eab377778a3f93043d28bf7c9108881ce860e9"
	},
	{
		"id": "83e10a59d3a5",
		"ts": "2026-12-05T03:18:15.277Z",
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
		"liquidityUsd": 1841745.34,
		"hash": "83e10a59d3a59b55414b6b8bd61dcd90895e9fd462d7435fd4be9542256c2614"
	},
	{
		"id": "7295e1bf501b",
		"ts": "2026-12-05T03:18:15.473Z",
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
		"liquidityUsd": 2324433.58,
		"hash": "7295e1bf501bec545fcc2fa3f595f9badb69bc20c238e88eb4ae7d32118c8d05"
	},
	{
		"id": "13d1a44c69e1",
		"ts": "2026-12-05T03:18:15.692Z",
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
		"liquidityUsd": 5801459.77,
		"hash": "13d1a44c69e121e122c242341ecc1ee220602ef4a61a93c7700af3e46ce8d87b"
	},
	{
		"id": "91c75c05b498",
		"ts": "2026-12-05T03:18:15.889Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1993643.38,
		"hash": "91c75c05b498697876f398639b1dbf9bc6f1fdb82c322e0701b9f16749916181"
	},
	{
		"id": "c252ff89601f",
		"ts": "2026-12-05T03:18:16.212Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 654534.79,
		"hash": "c252ff89601fd22a5e0e1386cd40cba49498eeab7e252c0d6362363acd96160d"
	},
	{
		"id": "b21b193b26e8",
		"ts": "2026-12-05T03:18:16.427Z",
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
		"liquidityUsd": 681801.84,
		"hash": "b21b193b26e8b921a3695d70d727143bbcc10009f88929a7f7b5efcf2e7983c2"
	},
	{
		"id": "8a85a8ff2368",
		"ts": "2026-12-05T03:18:16.624Z",
		"symbol": "MSTRc",
		"token": "0xb2000000000000000000004884b426556b92883d",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 350997.12,
		"hash": "8a85a8ff23689f114471e6c8df585e02f903cd5f311aa861dbbc89335eba467b"
	},
	{
		"id": "72c313dcd7e9",
		"ts": "2026-12-05T03:18:16.863Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 938807.45,
		"hash": "72c313dcd7e9148ca4b6bf9f9d7cffe2dbabfc1fa0359243b6956dd250279912"
	},
	{
		"id": "fe1e2d7b7634",
		"ts": "2026-12-05T03:18:17.084Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2488105.44,
		"hash": "fe1e2d7b76347c4de383fce0c82a50d433c7581f1bb1854147526a52b4ee737e"
	},
	{
		"id": "92b329ba2a1c",
		"ts": "2026-12-04T21:20:26.638Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 96361069.59,
		"hash": "92b329ba2a1c423553b9cdb2fe4fb871b2715324782935d9e36041073365f79a"
	},
	{
		"id": "0f5172f33575",
		"ts": "2026-12-04T21:20:26.908Z",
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
		"liquidityUsd": 22554590.26,
		"hash": "0f5172f33575a5a66fab2fc8fdef2f0cdcdac23c0a72f4da49ad3d3b9477c035"
	},
	{
		"id": "50012d037189",
		"ts": "2026-12-04T21:20:27.189Z",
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
		"liquidityUsd": 302205.11,
		"hash": "50012d037189aecf854479a65bfab852c87ca59e7685c6679421bb1ecd1a2a69"
	},
	{
		"id": "cda379db6051",
		"ts": "2026-12-04T21:20:27.439Z",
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
		"liquidityUsd": 2572058.51,
		"hash": "cda379db6051ec94bae0d35f8e8aaca9a5813226f76fcc4901f072d1d4273d4e"
	},
	{
		"id": "7a6dffe6b6fe",
		"ts": "2026-12-04T21:20:27.723Z",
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
		"liquidityUsd": 321901.07,
		"hash": "7a6dffe6b6fe9eb992d5b2c1b25504f60becd09f423fc659ef696e9ceefe1332"
	},
	{
		"id": "c5f22483db61",
		"ts": "2026-12-04T21:20:27.988Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 701784.08,
		"hash": "c5f22483db6133ae4f1854f6abe47a4bb8866411892bd371b8eee769fcae20fc"
	},
	{
		"id": "b0e5ed54184c",
		"ts": "2026-12-04T21:20:28.293Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 84606.12,
		"hash": "b0e5ed54184c1db5580bb444a2a94937583e91cbf5a216a79ff99e3c7b9bd912"
	},
	{
		"id": "a34f397376e4",
		"ts": "2026-12-04T21:20:28.552Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 733422.36,
		"hash": "a34f397376e4f894c1ffecdd6f1d80127f22abaee1ac38cef67bd8c970bc9468"
	},
	{
		"id": "71afd17797c3",
		"ts": "2026-12-04T21:20:28.831Z",
		"symbol": "ANTS",
		"token": "0x25157582E96bc70344B92c402e29f5196e1C47d9",
		"score": 75,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.5,
		"flags": [
			"new_pair_under_24h",
			"volume_liquidity_anomaly"
		],
		"liquidityUsd": 75511.29,
		"hash": "71afd17797c308226e5018a83ec24a60a54314da8232a08a8b8bcbb8afa97af4"
	},
	{
		"id": "85e19224022d",
		"ts": "2026-12-04T21:20:29.078Z",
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
		"liquidityUsd": 627582.25,
		"hash": "85e19224022d5e1d5fd19d6e9ce7624c34d45ff480d079681cc192e14c2f02ea"
	},
	{
		"id": "e06f5758652d",
		"ts": "2026-12-04T21:20:29.346Z",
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
		"liquidityUsd": 1895116.25,
		"hash": "e06f5758652d964daa721734c64df294f1eef26ea58dc2569351652ca9580c97"
	},
	{
		"id": "d814075387aa",
		"ts": "2026-12-04T21:20:29.575Z",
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
		"liquidityUsd": 2362801.93,
		"hash": "d814075387aa50767dc81e188ed549d0f73db9f148ce3b4d5a722292927357d9"
	},
	{
		"id": "0b6445d56c35",
		"ts": "2026-12-04T21:20:29.841Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 679123.48,
		"hash": "0b6445d56c357c1a296148198266dbaf8b16eba36d2f7834a9a7131dd3cb102b"
	},
	{
		"id": "8a62728d6c39",
		"ts": "2026-12-04T21:20:30.070Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2165017.59,
		"hash": "8a62728d6c39bb2c510d70c521b00797171205b2c3a36d6c19437796029ca9a4"
	},
	{
		"id": "8279f604fc52",
		"ts": "2026-12-04T21:20:30.336Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3038403.57,
		"hash": "8279f604fc52288002164f18231c8594b54f948d27e691f10bffb85dac21f551"
	},
	{
		"id": "9311d4bbcff2",
		"ts": "2026-12-04T21:20:30.564Z",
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
		"liquidityUsd": 661473.94,
		"hash": "9311d4bbcff2c32f83f28e35d16fd5a71734685a1b61174622a6f52c62f0b1d4"
	},
	{
		"id": "6efc61240403",
		"ts": "2026-12-04T21:20:30.829Z",
		"symbol": "MSTRc",
		"token": "0xb2000000000000000000004884b426556b92883d",
		"score": 20,
		"rating": "critical",
		"verdict": "LIKELY_RUG",
		"confidence": 0.6,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 410350.43,
		"hash": "6efc61240403a3d24005d13faa9f6a81132aa64d237f75df24fcd9addf35552c"
	},
	{
		"id": "03bbc99a0a8d",
		"ts": "2026-12-04T21:20:31.062Z",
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
		"liquidityUsd": 833907.72,
		"hash": "03bbc99a0a8de2ac6b89de5d23112ca47a974a4f215e76f14e5d2bc094ae61ed"
	},
	{
		"id": "a7ce3da6afae",
		"ts": "2026-12-04T21:20:31.327Z",
		"symbol": "cbZEC",
		"token": "0xB2000000000000000000008501b13360000cb2EC",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 913604.15,
		"hash": "a7ce3da6afaea81bed65f90b94b0ba89a5b5137d2efc17ae48790e19d38b48fa"
	},
	{
		"id": "6a7eb3760795",
		"ts": "2026-12-04T12:47:40.412Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 99667749.51,
		"hash": "6a7eb3760795775ccb61fa65687da45bce434734f3871fe61b71004c4eb2c5e7"
	},
	{
		"id": "9201491faa16",
		"ts": "2026-12-04T12:47:40.906Z",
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
		"liquidityUsd": 24510440.1,
		"hash": "9201491faa1699b033630928f141f01f86002a9503f8307d2ebc56c95ea1292b"
	},
	{
		"id": "cca6de52e38e",
		"ts": "2026-12-04T12:47:41.175Z",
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
		"liquidityUsd": 317890.54,
		"hash": "cca6de52e38efc99c077ea3683c54d8e5e983557e737441f29da482c41b3c7ba"
	},
	{
		"id": "5f1b86b79f82",
		"ts": "2026-12-04T12:47:41.404Z",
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
		"liquidityUsd": 2657710.44,
		"hash": "5f1b86b79f8227fd74ac6681ff40334f940429d8421a3545392d7cd3e38243ab"
	},
	{
		"id": "03a168137a1a",
		"ts": "2026-12-04T12:47:41.690Z",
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
		"liquidityUsd": 309307.46,
		"hash": "03a168137a1a7466bd06f6848d185e09fa6babaa614f242e1f3eea1965f6d62e"
	},
	{
		"id": "d2daebb1e88d",
		"ts": "2026-12-04T12:47:41.949Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 735243.96,
		"hash": "d2daebb1e88d33596199804be70173182077ac0c3c10dc27edbb761ce16ee56f"
	},
	{
		"id": "fb3e689f1616",
		"ts": "2026-12-04T12:47:42.178Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 84596.92,
		"hash": "fb3e689f1616ab7abb4711750d8b902b31572990686765547b03aa1dbe0c97ba"
	},
	{
		"id": "83abec1a1458",
		"ts": "2026-12-04T12:47:42.463Z",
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
		"liquidityUsd": 836477.21,
		"hash": "83abec1a1458d6f4e3390f4508706155b8281d3c7b774d984c76ec8ad92080a3"
	},
	{
		"id": "379697e8f14c",
		"ts": "2026-12-04T12:47:42.747Z",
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
		"liquidityUsd": 664946.93,
		"hash": "379697e8f14c6ef8264b2750672b5d6f5181d1b421da5adc6124593ad5b0153c"
	},
	{
		"id": "c18fa9fdf14f",
		"ts": "2026-12-04T12:47:42.974Z",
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
		"liquidityUsd": 831487.15,
		"hash": "c18fa9fdf14f3b3ac3bbca5532fbc62ec021a76a4bfe3dd26a0ba8c3fc7b1215"
	},
	{
		"id": "b4f69dd5d20a",
		"ts": "2026-12-04T12:47:43.238Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 722325.76,
		"hash": "b4f69dd5d20aad89a5038cac5772107e943214ef9b45535d987182ac61ed5e9d"
	},
	{
		"id": "bac7e7fee6ff",
		"ts": "2026-12-04T12:47:43.482Z",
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
		"liquidityUsd": 2371511.44,
		"hash": "bac7e7fee6ffa967e15e2a846834c97fe85bf452bf265948be35e1362a65a6be"
	},
	{
		"id": "4d8ca87a5bfd",
		"ts": "2026-12-04T12:47:43.693Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1275059.72,
		"hash": "4d8ca87a5bfdcc1e79046aee8c2478b199a459826f0118b50290b87fff7e130c"
	},
	{
		"id": "65539e81cbbc",
		"ts": "2026-12-04T12:47:43.936Z",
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
		"liquidityUsd": 6433363.27,
		"hash": "65539e81cbbcb752758772847cf88d9abe0735bb1a8b06b4f8c8d499f8907cbe"
	},
	{
		"id": "6ca3b5f2b079",
		"ts": "2026-12-04T12:47:44.184Z",
		"symbol": "ants",
		"token": "0xa87EE81b2C0Bc659307ca2D9ffdC38514DD85263",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3072400.67,
		"hash": "6ca3b5f2b079cf59d26d0531c6cab0c4e0dedbd9fad3c299f1e2df20857fe2e8"
	},
	{
		"id": "34d411f685f1",
		"ts": "2026-12-04T12:47:44.398Z",
		"symbol": "cbZEC",
		"token": "0xB2000000000000000000008501b13360000cb2EC",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1378328.62,
		"hash": "34d411f685f11a894cbdb1d08837fa3669e6b50ebb3f0837462e1c96f1c9d96e"
	},
	{
		"id": "60f59d797cb3",
		"ts": "2026-12-04T12:47:44.643Z",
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
		"liquidityUsd": 686116.24,
		"hash": "60f59d797cb3f79a041d5377f8131f66e50db1d5597300a19807bbc1ec7f0cd6"
	},
	{
		"id": "bf5c49a47530",
		"ts": "2026-12-04T12:47:44.888Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2259264.94,
		"hash": "bf5c49a47530fb610ab2432fc56baa1af10ff19bed9c52cd2e2a92151bbb5b82"
	},
	{
		"id": "c739c4c2c289",
		"ts": "2026-12-04T12:47:45.123Z",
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
		"liquidityUsd": 1593991.9,
		"hash": "c739c4c2c289e96db27f5759318ada062f9a73449d5e7197e48298bed62073c5"
	},
	{
		"id": "43ad5cda072c",
		"ts": "2026-12-03T23:32:50.057Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 100973009.65,
		"hash": "43ad5cda072cfd7c380b5b62bab4254960580010669f47242f52f73e9340b45b"
	},
	{
		"id": "d2f081d5c480",
		"ts": "2026-12-03T23:32:50.397Z",
		"symbol": "cbBTC",
		"token": "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 24547136.76,
		"hash": "d2f081d5c480e792e1c5cf8303f8c74ed657cd26d18a6cf0d66bba8e5857cdad"
	},
	{
		"id": "7acca4f91c83",
		"ts": "2026-12-03T23:32:50.611Z",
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
		"liquidityUsd": 322953.69,
		"hash": "7acca4f91c8331f057befc0479aae5b856e94be86b88138462b01a1ccbded8c1"
	},
	{
		"id": "af84bda74038",
		"ts": "2026-12-03T23:32:50.836Z",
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
		"liquidityUsd": 2687697.97,
		"hash": "af84bda740388915976acd46b259a7216d8ebe157512bbe64e4bad7f54f90772"
	},
	{
		"id": "286fe71cf206",
		"ts": "2026-12-03T23:32:51.170Z",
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
		"liquidityUsd": 315872.56,
		"hash": "286fe71cf206a08fd5871a6223ae2c2c2838d4dd23458e614c8bc4d190972059"
	},
	{
		"id": "d1e20eda06ab",
		"ts": "2026-12-03T23:32:51.382Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 774495.38,
		"hash": "d1e20eda06aba4cb2d9916fdf4f437b68108767602c462550a963362e37e25e5"
	},
	{
		"id": "4c7bc64176e0",
		"ts": "2026-12-03T23:32:51.635Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 84602.67,
		"hash": "4c7bc64176e0dcf5958dea13b003f3b0919889849bdc84291aaa21d704f4d388"
	},
	{
		"id": "87d856803317",
		"ts": "2026-12-03T23:32:51.837Z",
		"symbol": "cbETH",
		"token": "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
		"score": 74,
		"rating": "medium",
		"verdict": "RISKY",
		"confidence": 0.48,
		"flags": [
			"volume_liquidity_anomaly",
			"owner_not_renounced",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 476819.58,
		"hash": "87d85680331763f51d69185b758eb2046cade18bf372bf2ddd526d93635ef037"
	},
	{
		"id": "bcd3fb23c345",
		"ts": "2026-12-03T23:32:52.049Z",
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
		"liquidityUsd": 637759.71,
		"hash": "bcd3fb23c3459952bb4703f3473fdcd582347c05e00f185448de203d82cba586"
	},
	{
		"id": "ac51fc8d280a",
		"ts": "2026-12-03T23:32:52.391Z",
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
		"liquidityUsd": 6499486.12,
		"hash": "ac51fc8d280a330599e3af2f4f49c283f845e26430b75bdee04a830271bd2416"
	},
	{
		"id": "824481a1ebd0",
		"ts": "2026-12-03T23:32:52.589Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable"
		],
		"liquidityUsd": 735932.01,
		"hash": "824481a1ebd04c4595f19cb66a2e55b75bc08a626d8f069d34c8e6daf174bf76"
	},
	{
		"id": "4fdbe4134011",
		"ts": "2026-12-03T23:32:52.793Z",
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
		"liquidityUsd": 744320.5,
		"hash": "4fdbe41340113169fc86aa68a3ccb468f6358d2e0c286e2db6c7ecacbf0785e5"
	},
	{
		"id": "4df4d7fed863",
		"ts": "2026-12-03T23:32:53.019Z",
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
		"liquidityUsd": 1673130.21,
		"hash": "4df4d7fed863610748a9798036d4d65fc3c816989c1d5e41f4ef3ea9facbb879"
	},
	{
		"id": "bd07dad11978",
		"ts": "2026-12-03T23:32:53.214Z",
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
		"liquidityUsd": 1791596.29,
		"hash": "bd07dad11978b1b6c3916551918a9432773f86ea9fea4b4f6776c1f0c65f823b"
	},
	{
		"id": "a5719cf9b4ee",
		"ts": "2026-12-03T23:32:53.441Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 562906.98,
		"hash": "a5719cf9b4eee3826c00912d97bee2d31081c541ca9c2e5729ee6ee8133787dc"
	},
	{
		"id": "b4626bd6c372",
		"ts": "2026-12-03T23:32:53.655Z",
		"symbol": "BNKR",
		"token": "0x22aF33FE49fD1Fa80c7149773dDe5890D3c76F3b",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1193596.02,
		"hash": "b4626bd6c372d1b92da66d0b0f1071ea064e0ba2c5bb84cfe5bb16661e060446"
	},
	{
		"id": "1ae7a3850a1b",
		"ts": "2026-12-03T23:32:53.884Z",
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
		"liquidityUsd": 2461146.73,
		"hash": "1ae7a3850a1b200d5d81674436db38cd4c9ef430af975a9eb9a26c5a21138abf"
	},
	{
		"id": "407aef340ffe",
		"ts": "2026-12-03T23:32:54.083Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2350347.39,
		"hash": "407aef340ffe24a4186b19bbbc232f56e9656cd34bfaac05666d5620d544c9ab"
	},
	{
		"id": "9f12388d8d8a",
		"ts": "2026-12-03T23:32:54.277Z",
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
		"liquidityUsd": 731410.58,
		"hash": "9f12388d8d8a2eb4f04ea15d9ac7ceed0a30bc82a35ee86960200f4b9e3f8964"
	},
	{
		"id": "0ef682730b02",
		"ts": "2026-12-02T23:48:07.750Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 102109795.62,
		"hash": "0ef682730b02b7a01fa0f11f145b9063822a688261d9caa80b18ee2ecafef6dd"
	},
	{
		"id": "1fd5d8bd8ede",
		"ts": "2026-12-02T23:48:08.005Z",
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
		"liquidityUsd": 29377320.38,
		"hash": "1fd5d8bd8ede77541f399620a31cde6fcc27b5c6612ffe2d31c8324612c1b097"
	},
	{
		"id": "2860425693fb",
		"ts": "2026-12-02T23:48:08.244Z",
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
		"liquidityUsd": 330748.63,
		"hash": "2860425693fb79f24361b641b3798137d348733e7ef5644ce00e96449979f406"
	},
	{
		"id": "eab366c91531",
		"ts": "2026-12-02T23:48:08.480Z",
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
		"liquidityUsd": 3018045.22,
		"hash": "eab366c915318456302a33b16136e52ce865b824f1a99b9d130da6ac97c92f2e"
	},
	{
		"id": "d8670c538123",
		"ts": "2026-12-02T23:48:08.748Z",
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
		"liquidityUsd": 377962.58,
		"hash": "d8670c538123eb7e1b175b20a05a2b521fa4012e00eeb7f52843453b3057ca04"
	},
	{
		"id": "b11bede57f06",
		"ts": "2026-12-02T23:48:09.646Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 776454.02,
		"hash": "b11bede57f06f57bc3a2af1010f9b3b40c328cafaf61395e540d9a99d8472ea2"
	},
	{
		"id": "469a2f9042ca",
		"ts": "2026-12-02T23:48:09.887Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 772781.92,
		"hash": "469a2f9042ca4b7b8c08d27cb70a6c7547ad204306c3663a60029b9a7125e977"
	},
	{
		"id": "5c6a9cffc7c7",
		"ts": "2026-12-02T23:48:10.109Z",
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
		"liquidityUsd": 1133762.86,
		"hash": "5c6a9cffc7c7c58ff15d98745bfdf7adaf42b7c11761f74b314ccb3a9c645106"
	},
	{
		"id": "ae92a76a37b2",
		"ts": "2026-12-02T23:48:10.385Z",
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
		"liquidityUsd": 2301282.56,
		"hash": "ae92a76a37b2417e791a403721d1b60f41048665c0d1f90244a229f6d2c8b1ab"
	},
	{
		"id": "e99a98fbcc2b",
		"ts": "2026-12-02T23:48:10.616Z",
		"symbol": "POD",
		"token": "0xeD664536023d8E4b1640C394777D34aBAFF1dF8F",
		"score": 40,
		"rating": "high",
		"verdict": "RISKY",
		"confidence": 0.2,
		"flags": [
			"hidden_owner",
			"owner_can_change_balance",
			"mintable",
			"extreme_holder_concentration"
		],
		"liquidityUsd": 3132010.96,
		"hash": "e99a98fbcc2becab89a432135bcad81148d14f845a8d51e4deaa05887dce9a33"
	},
	{
		"id": "db50b363025e",
		"ts": "2026-12-02T23:48:11.507Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 746378.22,
		"hash": "db50b363025e223328a62467605b7be5a755929535be681cec8a75f39d7f0146"
	},
	{
		"id": "8814c255c696",
		"ts": "2026-12-02T23:48:11.984Z",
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
		"liquidityUsd": 779820.8,
		"hash": "8814c255c696a709b387750fe488b9c0c3c2e580ace0da372d81b5e29786ef04"
	},
	{
		"id": "93c978c9b0e6",
		"ts": "2026-12-02T23:48:12.317Z",
		"symbol": "KNTQ",
		"token": "0xb80194e3868511b8f43E1D5d6E255cD9e7c3e7dD",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 602190.05,
		"hash": "93c978c9b0e66d4ade4ca4bb02b22230d631e2ee71a7b22e1b184e1b00452da7"
	},
	{
		"id": "10ec9b85b60e",
		"ts": "2026-12-02T23:48:12.631Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2677566.07,
		"hash": "10ec9b85b60eaf4c4556437934c5ceaf1ecb2c7aa64b98a8db8c1de23464b8a2"
	},
	{
		"id": "bc180cff8d7c",
		"ts": "2026-12-02T23:48:12.925Z",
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
		"liquidityUsd": 1126980.82,
		"hash": "bc180cff8d7ce7e9afd72df009f2de0b162b36b493d892cc798bb8034d6a7ed2"
	},
	{
		"id": "f7a7bd0989cf",
		"ts": "2026-12-02T23:48:13.166Z",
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
		"liquidityUsd": 178768.97,
		"hash": "f7a7bd0989cf6efd5657494973d256ebc91e9eb4db04dd349e79fd09a4b1527b"
	},
	{
		"id": "2e6493763390",
		"ts": "2026-12-02T23:48:13.398Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 669380.82,
		"hash": "2e64937633902e636fef80bcf3affbc1b093322256fba41eb24b50dd7920fc82"
	},
	{
		"id": "ad63ec20ff5c",
		"ts": "2026-12-02T23:48:13.622Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 622435.54,
		"hash": "ad63ec20ff5c6cb329395f6cf8db2be803bbde85b43a4aac158132dd932d9ba0"
	},
	{
		"id": "9ce58f1811c7",
		"ts": "2026-12-02T23:48:13.837Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 585505.85,
		"hash": "9ce58f1811c7cce1d04639eab9cbcc0154912b1942fe83e73033907e13dc0c6c"
	},
	{
		"id": "ced49126b2ce",
		"ts": "2026-12-02T23:48:14.087Z",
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
		"liquidityUsd": 1211616.53,
		"hash": "ced49126b2cef6c7c3ad3532b4f2f9b640f6cf8b3e27a41f8ac87f7ec3e3f8b4"
	},
	{
		"id": "16d526132b4d",
		"ts": "2026-12-02T01:04:11.558Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 102190379.11,
		"hash": "16d526132b4d83682b0eead897a2efd36d0521e1bb06c2bcc49d1d6ec7970e6f"
	},
	{
		"id": "98523253800c",
		"ts": "2026-12-02T01:04:11.834Z",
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
		"liquidityUsd": 29591887.15,
		"hash": "98523253800cbab3b07e099de052aa8bb4e8eb910e756f21d86d4b2fbb896690"
	},
	{
		"id": "ead2d0e917a4",
		"ts": "2026-12-02T01:04:12.080Z",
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
		"liquidityUsd": 338959.05,
		"hash": "ead2d0e917a43c476a2b36290d6cf26d64d926f524e39ea8cc3399016e1837c5"
	},
	{
		"id": "c77c96b27c20",
		"ts": "2026-12-02T01:04:12.363Z",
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
		"liquidityUsd": 3159570.39,
		"hash": "c77c96b27c2025c7d1ce5bc1dfbc817817e9b769a4e32e3e2f25c615c1e854f3"
	},
	{
		"id": "9701a0f8f90b",
		"ts": "2026-12-02T01:04:12.936Z",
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
		"liquidityUsd": 375877.57,
		"hash": "9701a0f8f90b91355ff8741fc69452a8bc878a3c44fe4e3ec746f907e6b2f023"
	},
	{
		"id": "0373db53394b",
		"ts": "2026-12-02T01:04:13.204Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 784611.88,
		"hash": "0373db53394b2b537039d61200bc691a5c3fa2ee839dbed797dcdb704aefd9f8"
	},
	{
		"id": "b669c49b259c",
		"ts": "2026-12-02T01:04:13.444Z",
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
		"liquidityUsd": 2177794.75,
		"hash": "b669c49b259c321da796d089598f6a18ae2a3e598f6896e5c3f782e5504be65d"
	},
	{
		"id": "f267fe9ebab1",
		"ts": "2026-12-02T01:04:13.725Z",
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
		"liquidityUsd": 1049498.88,
		"hash": "f267fe9ebab17f003582ece7bf1c933a791d51f6af478dcbe5d32e66b957ae6d"
	},
	{
		"id": "d641479b76f2",
		"ts": "2026-12-02T01:04:14.033Z",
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
		"liquidityUsd": 1080777.72,
		"hash": "d641479b76f2b230ba5444464eedd9270478fdd2140680aceec2d0d37aa30422"
	},
	{
		"id": "e6ef4eefd31c",
		"ts": "2026-12-02T01:04:14.299Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"extreme_holder_concentration"
		],
		"liquidityUsd": 4924641.5,
		"hash": "e6ef4eefd31cc683923bcb3275618d558877ad41ed1c154df82876b6a7447027"
	},
	{
		"id": "8f17de8d82c3",
		"ts": "2026-12-02T01:04:14.521Z",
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
		"liquidityUsd": 2177782.43,
		"hash": "8f17de8d82c378ccb7a3aae784f829d924dbcbb685bb3e2d447c71130281046b"
	},
	{
		"id": "95da36ad6369",
		"ts": "2026-12-02T01:04:14.775Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 753953.29,
		"hash": "95da36ad6369b637594a963d91f1a1ada9d2c929c355ea3763dc1767e6aa9b41"
	},
	{
		"id": "e0a49f783d94",
		"ts": "2026-12-02T01:04:14.997Z",
		"symbol": "KNTQ",
		"token": "0xb80194e3868511b8f43E1D5d6E255cD9e7c3e7dD",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"volume_liquidity_anomaly",
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 631796.81,
		"hash": "e0a49f783d94226641a66cde9560ee36206566da7d10d96f0b2283402cf4ca31"
	},
	{
		"id": "0a87286999fa",
		"ts": "2026-12-02T01:04:15.259Z",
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
		"liquidityUsd": 6906195.87,
		"hash": "0a87286999fae5759f90f4d061586a3d93e462c23add0778fab901f3febab1b1"
	},
	{
		"id": "90e81a5ea6c7",
		"ts": "2026-12-02T01:04:15.513Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 671782.91,
		"hash": "90e81a5ea6c72bdee18c54c37394b7cb94968e732735e93ad8e014f7cac4d3d1"
	},
	{
		"id": "7261febd5496",
		"ts": "2026-12-02T01:04:15.808Z",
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
		"liquidityUsd": 1209550.63,
		"hash": "7261febd5496a4f458fbb65146438de759c931ab74ee2fca3b89eef577153024"
	},
	{
		"id": "9776f74f7b84",
		"ts": "2026-12-02T01:04:16.030Z",
		"symbol": "AMZNc",
		"token": "0xb200000000000000000000d9192b6B456483C2E8",
		"score": 30,
		"rating": "high",
		"verdict": "LIKELY_RUG",
		"confidence": 0.4,
		"flags": [
			"security_check_unavailable",
			"sim_honeypot"
		],
		"liquidityUsd": 1361397.02,
		"hash": "9776f74f7b84bd689cb1a8c10b03eec36b1e6cf9e5cf9ce6bde0ac71dc6d8ed6"
	},
	{
		"id": "29414673deb2",
		"ts": "2026-12-02T01:04:16.291Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 624782.58,
		"hash": "29414673deb2c86446f4c17d752a365407d331a5812185c13af615fde9326fdf"
	},
	{
		"id": "6376f454fb42",
		"ts": "2026-12-02T01:04:16.544Z",
		"symbol": "LMTS",
		"token": "0x9EadbE35F3Ee3bF3e28180070C429298a1b02F93",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 175499.18,
		"hash": "6376f454fb4268bd28a641be9136e6cbf1d12b3441d183e52fe7ce662bc089e6"
	},
	{
		"id": "458e30e92b0e",
		"ts": "2026-12-02T01:04:16.838Z",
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
		"liquidityUsd": 46670.8,
		"hash": "458e30e92b0ee3ff41b3b4a8bd194c694b71f677ed2e718f9eb40467aaf3a498"
	},
	{
		"id": "421e7d8ad41e",
		"ts": "2026-12-01T05:28:05.655Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 96862684.28,
		"hash": "421e7d8ad41e19369ee706fa54cb2dd2f0c2f5dad6b5d761603d51eea786cbaf"
	},
	{
		"id": "c5f6d28ee581",
		"ts": "2026-12-01T05:28:05.867Z",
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
		"liquidityUsd": 29546600.84,
		"hash": "c5f6d28ee581dd8f7be857a6049d3bb288585f130eb11067507900c3692af99d"
	},
	{
		"id": "940dd9b58195",
		"ts": "2026-12-01T05:28:06.103Z",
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
		"liquidityUsd": 341256.73,
		"hash": "940dd9b5819528601beb8c2630235b187baed95c05563d8ecc7732961714f792"
	},
	{
		"id": "0d5c2ddccd0e",
		"ts": "2026-12-01T05:28:06.295Z",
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
		"liquidityUsd": 3189163.89,
		"hash": "0d5c2ddccd0ea41262ea4ef5e98259c8f5ca413d6513842bba59501251fd1155"
	},
	{
		"id": "da07ec38759b",
		"ts": "2026-12-01T05:28:06.516Z",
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
		"liquidityUsd": 387357.86,
		"hash": "da07ec38759b763c426570ee0771454d86a300305addff47c0fb9ecbe03d8e5e"
	},
	{
		"id": "05f0a5186781",
		"ts": "2026-12-01T05:28:06.728Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 800811.75,
		"hash": "05f0a5186781c0306f50979b009a1eeab50dd2a614cf09b39286453f1d3718b2"
	},
	{
		"id": "d80e4baa93b0",
		"ts": "2026-12-01T05:28:06.943Z",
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
		"liquidityUsd": 2074457.63,
		"hash": "d80e4baa93b07ea6138717ae1d1d520448874a553e7d4ff3feacf8c6cc576cbd"
	},
	{
		"id": "e96272f573e1",
		"ts": "2026-12-01T05:28:07.131Z",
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
		"liquidityUsd": 1149708.5,
		"hash": "e96272f573e1fcb5a4bdeadaff193f440c24b49244b114a900e3fd91c874a2c4"
	},
	{
		"id": "91263f7d3bae",
		"ts": "2026-12-01T05:28:07.351Z",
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
		"liquidityUsd": 2074457.63,
		"hash": "91263f7d3baefc02eb250345c43cfb89a7a4b259c59e0d08cf47e77fc4d34825"
	},
	{
		"id": "3c0894aedac1",
		"ts": "2026-12-01T05:28:07.556Z",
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
		"liquidityUsd": 730470.67,
		"hash": "3c0894aedac1d3edd3147f96668f3aa868f4260818d0a7452fe04d2530fae0d8"
	},
	{
		"id": "6352db18dbd0",
		"ts": "2026-12-01T05:28:07.797Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 646565.2,
		"hash": "6352db18dbd061611e4a4fe058b4a6414c071027e238a47ca800970442b49d5a"
	},
	{
		"id": "1e3adc0e0310",
		"ts": "2026-12-01T05:28:08.122Z",
		"symbol": "KNTQ",
		"token": "0xb80194e3868511b8f43E1D5d6E255cD9e7c3e7dD",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 656832.61,
		"hash": "1e3adc0e031050127b09402477499dfd2e07d8c4ead671f6fcdfebed7c221894"
	},
	{
		"id": "800a2fe52f3b",
		"ts": "2026-12-01T05:28:08.330Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3586117.38,
		"hash": "800a2fe52f3b55cb9407f46a29a51f614c91ef165f65df9c43cf8c759ff4bbbf"
	},
	{
		"id": "94879b2a43d2",
		"ts": "2026-12-01T05:28:08.551Z",
		"symbol": "ZRO",
		"token": "0x6985884C4392D348587B19cb9eAAf157F13271cd",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 279581.92,
		"hash": "94879b2a43d249bf4dc68e4a35ae21fc4c864846540be0bf682593f73a7ccdc7"
	},
	{
		"id": "168fce447256",
		"ts": "2026-12-01T05:28:08.746Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 678047.35,
		"hash": "168fce447256152008cb6f4dfc8dda3a30f7b5f2fff5cfebb111e1f3b08d8292"
	},
	{
		"id": "e5cd3b1868b8",
		"ts": "2026-12-01T05:28:08.972Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2470195,
		"hash": "e5cd3b1868b8af19acaa067f5f56f69e52f9573d68a9b22e421ec31d79c231f2"
	},
	{
		"id": "79eb61bcf007",
		"ts": "2026-12-01T05:28:09.151Z",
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
		"liquidityUsd": 7191484.37,
		"hash": "79eb61bcf00731ef73b8efc9785b345ef2770068840e08fec7e4e67864767db4"
	},
	{
		"id": "3efbee5f7976",
		"ts": "2026-12-01T05:28:09.369Z",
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
		"liquidityUsd": 132876.05,
		"hash": "3efbee5f7976a73557541efc1cdab1099211a947e635eeba15e055efeb0720fe"
	},
	{
		"id": "9c407d4293c4",
		"ts": "2026-12-01T05:28:09.558Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 557251.76,
		"hash": "9c407d4293c4bef704a6d920266892cb9363275ee3e38faabd34986d8654ac7f"
	},
	{
		"id": "f183d31c9208",
		"ts": "2026-12-01T05:28:09.825Z",
		"symbol": "EDEL",
		"token": "0xFb31f85A8367210B2e4Ed2360D2dA9Dc2D2Ccc95",
		"score": 90,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.8,
		"flags": [
			"medium_liquidity",
			"security_check_unavailable"
		],
		"liquidityUsd": 10337.6,
		"hash": "f183d31c92087f10fc7504dd32ae9d5489108318f35cde8b16592930db349aac"
	},
	{
		"id": "b76806170a92",
		"ts": "2026-11-30T14:52:29.953Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 92998768.11,
		"hash": "b76806170a92261455cf2537aae7728138d0cca61cd05ca88c4c7aa813298dd1"
	},
	{
		"id": "c5cb8dcb5137",
		"ts": "2026-11-30T14:52:30.698Z",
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
		"liquidityUsd": 28646208.09,
		"hash": "c5cb8dcb5137f2588c63f9362c734c25609b0a0c51bb8732645c4f038916de44"
	},
	{
		"id": "8b1c561cc751",
		"ts": "2026-11-30T14:52:30.969Z",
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
		"liquidityUsd": 342857.07,
		"hash": "8b1c561cc751da3e9cef98146393770408b1f73f25fbfac54a1ab1e30595ea6c"
	},
	{
		"id": "34f6e70d9845",
		"ts": "2026-11-30T14:52:31.244Z",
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
		"liquidityUsd": 3092933.53,
		"hash": "34f6e70d9845031650ccdef0fbc5ba6e2f5157869e964a42a92541c35d48c7e9"
	},
	{
		"id": "cbe1b33764ce",
		"ts": "2026-11-30T14:52:31.532Z",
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
		"liquidityUsd": 371618.75,
		"hash": "cbe1b33764ce751e81aa39c72915827c973c9f65f5cb630dadafb8fbc31a7a25"
	},
	{
		"id": "857e817c09dd",
		"ts": "2026-11-30T14:52:31.819Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 754215.48,
		"hash": "857e817c09ddf4177a15c2a3c4c49b1a3bbd81f84ba0e6cdc8c08a6580482833"
	},
	{
		"id": "209507586e5c",
		"ts": "2026-11-30T14:52:32.086Z",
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
		"liquidityUsd": 1812023.24,
		"hash": "209507586e5ceeff450c95293fde0acc1c765a588d1c09522fc95cec11909558"
	},
	{
		"id": "ab7ef10b2836",
		"ts": "2026-11-30T14:52:32.357Z",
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
		"liquidityUsd": 1347969.81,
		"hash": "ab7ef10b283695cbc64b878793840a4ae625318f2322ccefb28d4e5970ab861b"
	},
	{
		"id": "c3c71e47fa25",
		"ts": "2026-11-30T14:52:32.634Z",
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
		"liquidityUsd": 1811344.54,
		"hash": "c3c71e47fa2544bf97cbdc7a69927067f7c46ae2e158e32d475d0b50460d88b4"
	},
	{
		"id": "8785b73290a4",
		"ts": "2026-11-30T14:52:32.903Z",
		"symbol": "HYPE",
		"token": "0x15D0e0c55a3E7eE67152aD7E89acf164253Ff68d",
		"score": 88,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.76,
		"flags": [
			"mintable",
			"owner_not_renounced",
			"elevated_holder_concentration"
		],
		"liquidityUsd": 235731.74,
		"hash": "8785b73290a4e552668f5eb8121514faa58e2c06898a06bbecc90d408d9dad10"
	}
]
