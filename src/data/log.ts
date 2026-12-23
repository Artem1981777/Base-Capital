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
	"updatedAt": "2026-12-23T06:58:57.462Z",
	"tokensScored": 24920,
	"verdictsIssued": 24920,
	"safe": 21116,
	"risky": 1747,
	"likelyRug": 2057,
	"ticks": 1392
}

export const verdicts: AgentVerdict[] = [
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
	},
	{
		"id": "0547b1d00d4d",
		"ts": "2026-12-21T16:34:20.575Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 67940682.32,
		"hash": "0547b1d00d4d752cae5b7b2928b665fbd82397d50f11fc81fb18b1971137d56e"
	},
	{
		"id": "fc8e82ffd17d",
		"ts": "2026-12-21T16:34:21.336Z",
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
		"liquidityUsd": 21748906.73,
		"hash": "fc8e82ffd17dbcf1fc27bafe10dd3dbda959aba6d51a5c549fb905212a55aedc"
	},
	{
		"id": "6db2d3f68d50",
		"ts": "2026-12-21T16:34:21.682Z",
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
		"liquidityUsd": 283039.13,
		"hash": "6db2d3f68d507e6a77725c4f8449f658a88ed16569ee4b81ed2360d0056d49f4"
	},
	{
		"id": "b5456b0587ff",
		"ts": "2026-12-21T16:34:21.971Z",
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
		"liquidityUsd": 2435575.59,
		"hash": "b5456b0587ffa29456a1f7efaf7fddf06e8ad631c142960b590473db7dae0b18"
	},
	{
		"id": "9052ffb75ec1",
		"ts": "2026-12-21T16:34:22.233Z",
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
		"liquidityUsd": 416800.39,
		"hash": "9052ffb75ec121ae55c1c8878161433951cfe0439ae4d944d627cddde4f05ffb"
	},
	{
		"id": "747d37e795ec",
		"ts": "2026-12-21T16:34:22.506Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 668556.8,
		"hash": "747d37e795ecb5a7572c58172ba18d0cae751f48853c50773dd057dfd6fd599e"
	},
	{
		"id": "7383b00e48f5",
		"ts": "2026-12-21T16:34:22.751Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4352847.68,
		"hash": "7383b00e48f54a3d52ff8c307fa99ac479e92e13429be0db7bc8fe85a5f4693c"
	},
	{
		"id": "3b48e12550a4",
		"ts": "2026-12-21T16:34:23.025Z",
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
		"liquidityUsd": 2057621.54,
		"hash": "3b48e12550a43cbf1214a02d7e98674d5921a0aefef462daacbd44813191cf2d"
	},
	{
		"id": "521a07df8c6f",
		"ts": "2026-12-21T16:34:23.275Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 319348.09,
		"hash": "521a07df8c6f3ad783b6dae0a468cd288142b11cd43b65d54f62a7610a226a91"
	},
	{
		"id": "a1ebb6661403",
		"ts": "2026-12-21T16:34:23.550Z",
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
		"liquidityUsd": 6947983.81,
		"hash": "a1ebb6661403b77558c3023df8e4b5275c3faf26dd41b197073b75f3b853fa81"
	},
	{
		"id": "55e20f163676",
		"ts": "2026-12-21T16:34:23.783Z",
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
		"liquidityUsd": 234654.35,
		"hash": "55e20f16367654db58d49612f06dda8d6e98866c926932e02216e9ec2a066955"
	},
	{
		"id": "8683257b8d0f",
		"ts": "2026-12-21T16:34:24.098Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 699263.95,
		"hash": "8683257b8d0f798f0a3ff99372ae7e50ceaddf14f98946b1cf65c6df9852f75f"
	},
	{
		"id": "97303cd6dcf0",
		"ts": "2026-12-21T16:34:24.331Z",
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
		"liquidityUsd": 4343468.93,
		"hash": "97303cd6dcf0845d2d8ebe2ba2579de352e12319f4ff1c14413e6c40979b2a8f"
	},
	{
		"id": "a16f31aaeb32",
		"ts": "2026-12-21T16:34:24.589Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1176954.7,
		"hash": "a16f31aaeb327892ee3ace878ba33417cd41b20bb1f2570f1daaaa969752c5be"
	},
	{
		"id": "357e8f93406c",
		"ts": "2026-12-21T16:34:24.817Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 785615.15,
		"hash": "357e8f93406c32f1c5e1fbd1c2076a62df8caf83ebc9b795e65ac0738ce97783"
	},
	{
		"id": "26397c2870f4",
		"ts": "2026-12-21T16:34:25.075Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 652198.31,
		"hash": "26397c2870f41b5bf4d5179904c1310499cafca24967fbcf91ee483467ad44cd"
	},
	{
		"id": "c36b2dc1110e",
		"ts": "2026-12-21T16:34:25.311Z",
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
		"liquidityUsd": 502079.82,
		"hash": "c36b2dc1110ed02572ee474c7e43f772f2a602066ace5791f0cfd1a126e20908"
	},
	{
		"id": "e4782695a46a",
		"ts": "2026-12-21T16:34:25.571Z",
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
		"liquidityUsd": 748840.3,
		"hash": "e4782695a46abf1edb13c80686d24d31e5844be184156d00a73d0dfe3ad9e8e3"
	},
	{
		"id": "036fd63eadc9",
		"ts": "2026-12-21T16:34:25.798Z",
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
		"liquidityUsd": 263344.32,
		"hash": "036fd63eadc934957b342e5fa151920334ad6cf082c2171443be7be4f1cc2627"
	},
	{
		"id": "9c4c52c0c3ad",
		"ts": "2026-12-21T16:34:26.159Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3722917.74,
		"hash": "9c4c52c0c3adc3c27d9ee301f3d8191cdc3a5d21fc3dddd92b35cb23bc90a979"
	},
	{
		"id": "6d6739341ec7",
		"ts": "2026-12-21T06:48:51.022Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 69400448.6,
		"hash": "6d6739341ec7434e012f726ea80eacadc000900473a3b89ba221ff3cfe8faf41"
	},
	{
		"id": "e0cfefb04949",
		"ts": "2026-12-21T06:48:51.493Z",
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
		"liquidityUsd": 22095231.12,
		"hash": "e0cfefb0494966706046c956acf9de9d39060adfa79c3efa113682f9698b6860"
	},
	{
		"id": "61a944bd8006",
		"ts": "2026-12-21T06:48:51.755Z",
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
		"liquidityUsd": 287161.33,
		"hash": "61a944bd800694b02d53754fae0b1e340b5b0f770947be47cd7b060a74b9e519"
	},
	{
		"id": "ec89587eeda3",
		"ts": "2026-12-21T06:48:51.999Z",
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
		"liquidityUsd": 2490528.59,
		"hash": "ec89587eeda30e2ef8c12ad08968957eb1a69aa0537c9fe9e64df59864f97c70"
	},
	{
		"id": "413fe3c94eae",
		"ts": "2026-12-21T06:48:52.245Z",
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
		"liquidityUsd": 416800.39,
		"hash": "413fe3c94eaebc8ed2e5bc56b9d601b051c6e8604cd44f0d9c740656e526dce8"
	},
	{
		"id": "aa7ee3cbea50",
		"ts": "2026-12-21T06:48:52.501Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 683361.69,
		"hash": "aa7ee3cbea508aa7f686f3c21ee88ff34b7ae99325cce36847493b4c818a10e1"
	},
	{
		"id": "ce9ade2661c0",
		"ts": "2026-12-21T06:48:52.744Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4494022.77,
		"hash": "ce9ade2661c00d8960a77cbbaeeeb76993c9225354449f5dabb77bdb6575a0a5"
	},
	{
		"id": "e3f0be65ebfe",
		"ts": "2026-12-21T06:48:52.991Z",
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
		"liquidityUsd": 2082562.15,
		"hash": "e3f0be65ebfe20b715970e27a1341cdc629c9cb1c9aef6537a7c472522c6f5b6"
	},
	{
		"id": "5ba4876d677a",
		"ts": "2026-12-21T06:48:53.258Z",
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
		"liquidityUsd": 7282583.54,
		"hash": "5ba4876d677a088ad60e099978c9a0cc2a573905eb9bce6c84241ea0061ddf02"
	},
	{
		"id": "7300a2a48515",
		"ts": "2026-12-21T06:48:53.502Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 314994.62,
		"hash": "7300a2a485159d32ba1ad706d146248bd5e0144c73bea309fbc05b75c0eebe98"
	},
	{
		"id": "069c834b3214",
		"ts": "2026-12-21T06:48:53.750Z",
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
		"liquidityUsd": 250070.6,
		"hash": "069c834b3214d1d861d82e8caa9262435fede9ec4e48e7eb23a98e1cfc981bf5"
	},
	{
		"id": "9d583a3055f7",
		"ts": "2026-12-21T06:48:53.977Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 813703.23,
		"hash": "9d583a3055f7210ad02d98b8ff1ab293109e7fa1642bb7fcb679d1c5af5fd0ee"
	},
	{
		"id": "d1ab9b622532",
		"ts": "2026-12-21T06:48:54.226Z",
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
		"liquidityUsd": 4493638.71,
		"hash": "d1ab9b622532226cbbf454a586f9258559b47d37d1d9987537d40dfe6e730437"
	},
	{
		"id": "06779c10b5ca",
		"ts": "2026-12-21T06:48:54.455Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1290975.77,
		"hash": "06779c10b5cae8b533c285b22562d76d4e88cf31c27e098ba835d8ae9f58f134"
	},
	{
		"id": "f1fe46a8b8f1",
		"ts": "2026-12-21T06:48:54.738Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4487380.91,
		"hash": "f1fe46a8b8f19a1d3470a36b11b68b2afefd0f1c2150ce9e78c4e8fea448059d"
	},
	{
		"id": "26f0c831b2f7",
		"ts": "2026-12-21T06:48:54.980Z",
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
		"liquidityUsd": 274079.74,
		"hash": "26f0c831b2f7c8964205c6e5198bfd9f9664e3d2f6e38f7b66613cba0580b54e"
	},
	{
		"id": "5368d6cdb7f7",
		"ts": "2026-12-21T06:48:55.207Z",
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
		"liquidityUsd": 602693.07,
		"hash": "5368d6cdb7f7226ac74f893539c5b6a9903a9c81a24d6193828d3afd237bb965"
	},
	{
		"id": "d332fc66384d",
		"ts": "2026-12-21T06:48:55.433Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 672695.38,
		"hash": "d332fc66384d72d14c34341f37ae4df12868c7c746dddf5082ad07814cbf7525"
	},
	{
		"id": "0cdce628fbe7",
		"ts": "2026-12-21T06:48:55.649Z",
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
		"liquidityUsd": 627622.47,
		"hash": "0cdce628fbe7cc7b6f388f4af7e2358c9c3c4f9626b451b493fd8cdd7389a74e"
	},
	{
		"id": "0fa5c80ef084",
		"ts": "2026-12-21T00:08:08.662Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 70302059.71,
		"hash": "0fa5c80ef084261b85b377fc50075298f56cff25f6a96bf46fb9ae4df453f4db"
	},
	{
		"id": "fbc3022921a0",
		"ts": "2026-12-21T00:08:08.933Z",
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
		"liquidityUsd": 22332504.75,
		"hash": "fbc3022921a05edacf6aa71b41be352127aa1ca419ec92910dbb3331ed240131"
	},
	{
		"id": "3b5ed6487829",
		"ts": "2026-12-21T00:08:09.186Z",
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
		"liquidityUsd": 290678.05,
		"hash": "3b5ed64878296cbad5ae98b3d1bbb50128ab3d995d3e03954ccca401933e671b"
	},
	{
		"id": "b85041b7c9e4",
		"ts": "2026-12-21T00:08:09.448Z",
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
		"liquidityUsd": 2509566.5,
		"hash": "b85041b7c9e44d9703fde05bb4df880a2902ef38a2f46c1d50172fe132ce0e72"
	},
	{
		"id": "2455e1e7d6dc",
		"ts": "2026-12-21T00:08:09.678Z",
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
		"liquidityUsd": 416800.39,
		"hash": "2455e1e7d6dcc5dd6219be4436693c2c3f32f8a5bcd339486b1c74e63f975d79"
	},
	{
		"id": "3e42d8574d20",
		"ts": "2026-12-21T00:08:09.920Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 683790.75,
		"hash": "3e42d8574d203613d582d20a01628b5e68c2ff2006cf9f526f5f4c7b528c1a04"
	},
	{
		"id": "49081ac41a0e",
		"ts": "2026-12-21T00:08:10.154Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4405732,
		"hash": "49081ac41a0ec3f0e43a29e8f47d7231cb64796d24dad435467cb8d77858b276"
	},
	{
		"id": "49f0e817451f",
		"ts": "2026-12-21T00:08:10.397Z",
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
		"liquidityUsd": 2128465.54,
		"hash": "49f0e817451f6bfcbe8ffa29e0a2a52cf813d41ffb8197fb05647d4d15a594d7"
	},
	{
		"id": "dc1056e2c6a0",
		"ts": "2026-12-21T00:08:10.869Z",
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
		"liquidityUsd": 7355097.37,
		"hash": "dc1056e2c6a038f3753eadd23f47ee4c52b2e09ca1f6f90fe341f2ceee9599b4"
	},
	{
		"id": "8ca71d055c5c",
		"ts": "2026-12-21T00:08:11.112Z",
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
		"liquidityUsd": 255775.89,
		"hash": "8ca71d055c5c93377448d299980aadf9bb7d2593c6c2c5bc97417d5bea58a874"
	},
	{
		"id": "a8b8130b3591",
		"ts": "2026-12-21T00:08:11.334Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 826699.93,
		"hash": "a8b8130b359134d8a3cadc0d04d43354091430b34dab75d8682e495504af17db"
	},
	{
		"id": "c3bf19118ec3",
		"ts": "2026-12-21T00:08:11.582Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 295451.61,
		"hash": "c3bf19118ec327f5de3a28f7baa10a5f5cc5548fdda4897c74290ce819b661cc"
	},
	{
		"id": "18c5a0bc4dce",
		"ts": "2026-12-21T00:08:11.824Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1349602.75,
		"hash": "18c5a0bc4dcedddac51284c376d506ea04e34b1c94d64322fccf2a354e3d5770"
	},
	{
		"id": "9192908cc63f",
		"ts": "2026-12-21T00:08:12.047Z",
		"symbol": "Surplus",
		"token": "0xC52aeDec3374422d7510E294cfAa90799595CBa3",
		"score": 86,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.72,
		"flags": [
			"medium_liquidity",
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 44897.21,
		"hash": "9192908cc63fae46942ac62f63a22d48d53f88cf34c7b9ca56c3a6414507cc27"
	},
	{
		"id": "f4f3c396e1bf",
		"ts": "2026-12-21T00:08:12.277Z",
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
		"liquidityUsd": 287249.85,
		"hash": "f4f3c396e1bfd6a6825321d815e40543d099ab0045edbe9389cc2880a944a668"
	},
	{
		"id": "ba265297e7df",
		"ts": "2026-12-21T00:08:12.516Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 5419243.29,
		"hash": "ba265297e7df1db247313cdb5a8f7fca076df07a20408d7a8fdf16b8022c685d"
	},
	{
		"id": "4ff3131c9970",
		"ts": "2026-12-21T00:08:12.742Z",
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
		"liquidityUsd": 575219.46,
		"hash": "4ff3131c9970d8a2f59c0b7355dbeface11fa91d93ff1e1e98bca8591d8f144c"
	},
	{
		"id": "7681ffbe3bfa",
		"ts": "2026-12-21T00:08:12.961Z",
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
		"liquidityUsd": 637537.35,
		"hash": "7681ffbe3bfad3bfa8f4a917938a5f34678eaaf222b0dd6bd5a650d599685360"
	},
	{
		"id": "551315dde893",
		"ts": "2026-12-21T00:08:13.192Z",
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
		"liquidityUsd": 837397.13,
		"hash": "551315dde89380e7b2474770d346c24aba90c83ace76b41f00071ebf1cb1dd04"
	},
	{
		"id": "3255bec6c2d0",
		"ts": "2026-12-20T20:25:26.498Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 71696460.06,
		"hash": "3255bec6c2d03240dbf18bf5105ed9dc3c87db6b20ca979ecd4ba21fc429a6f4"
	},
	{
		"id": "e6054ec3f525",
		"ts": "2026-12-20T20:25:26.893Z",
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
		"liquidityUsd": 22549761.15,
		"hash": "e6054ec3f5257052736308098d0bf15e5b2ed81fddffe6477efe5422b584004e"
	},
	{
		"id": "c59264b34eec",
		"ts": "2026-12-20T20:25:27.117Z",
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
		"liquidityUsd": 292402.88,
		"hash": "c59264b34eec4acd0a5945dfabca0a88a4e1647f78f28a52868f576cd197b5be"
	},
	{
		"id": "685c4130a37e",
		"ts": "2026-12-20T20:25:27.336Z",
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
		"liquidityUsd": 2541206.05,
		"hash": "685c4130a37ec27de1c8c53f04254531862129b96ae0078287cfb7e823f899bd"
	},
	{
		"id": "42412765c48c",
		"ts": "2026-12-20T20:25:27.554Z",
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
		"liquidityUsd": 296588.39,
		"hash": "42412765c48cf4f29a82d9e6a8ce75c923c638cf965fd2eaf5fd5bbd3520e34b"
	},
	{
		"id": "da0fbbd94c96",
		"ts": "2026-12-20T20:25:27.775Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 697242.01,
		"hash": "da0fbbd94c966085f965c687ee437670fe413dd37d2e16747d95a5564eed5323"
	},
	{
		"id": "7e9be5f74e02",
		"ts": "2026-12-20T20:25:27.990Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4353342.12,
		"hash": "7e9be5f74e02a51389aaf18071dc21629a3945bdfc583cd3562ddeff78321042"
	},
	{
		"id": "09c5d3c33bd5",
		"ts": "2026-12-20T20:25:28.239Z",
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
		"liquidityUsd": 2151298.46,
		"hash": "09c5d3c33bd54ea890f2ee9103c6da54f83fc38ac7fd1b48418e812008c3c0d6"
	},
	{
		"id": "986e6ea1bcd5",
		"ts": "2026-12-20T20:25:28.454Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 819769.48,
		"hash": "986e6ea1bcd5c0e436709f049aaab2e194a1b29deb871eb9e59d4966b5270a27"
	},
	{
		"id": "fea0269d539e",
		"ts": "2026-12-20T20:25:28.666Z",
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
		"liquidityUsd": 7471241.62,
		"hash": "fea0269d539ee732cd12fe27fa6bf2b754ca7291aeac497f62f4a7af2905ccc1"
	},
	{
		"id": "770c742c906e",
		"ts": "2026-12-20T20:25:28.862Z",
		"symbol": "QUADRA",
		"token": "0xB200000000000000000000bdb78b7B145fB15d7F",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 279858.5,
		"hash": "770c742c906e212d9faa7fc9cc08c3cd21fb65e8556decef4fd9b249bd312e9d"
	},
	{
		"id": "9b97e7e49bb7",
		"ts": "2026-12-20T20:25:29.061Z",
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
		"liquidityUsd": 44663.46,
		"hash": "9b97e7e49bb761a31dcb1f9363c8b7c28b24d41d1ccdcbb8d1ccd7f142cefbeb"
	},
	{
		"id": "45a57b163221",
		"ts": "2026-12-20T20:25:29.274Z",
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
		"liquidityUsd": 256497.13,
		"hash": "45a57b163221eb1039589fd8fcce30b6ff96d27504fb118e6eff8383e81a6ebd"
	},
	{
		"id": "928cfcac677a",
		"ts": "2026-12-20T20:25:29.470Z",
		"symbol": "Surplus",
		"token": "0x5F29BF1588AD90060A5fA99950Da88cA60b9F03B",
		"score": 85,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.7,
		"flags": [
			"new_pair_under_24h",
			"security_check_unavailable"
		],
		"liquidityUsd": 1371988.62,
		"hash": "928cfcac677a768aa3bbb7d54d7b81792e0e3c65f57fc4f058e2d4a722c4c403"
	},
	{
		"id": "36c52eea4b80",
		"ts": "2026-12-20T20:25:29.666Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 6220725.38,
		"hash": "36c52eea4b80abe499b0bf96d7fdeb58bb25fe43509b6b40d509cb94a2af3991"
	},
	{
		"id": "41e1021bf775",
		"ts": "2026-12-20T20:25:29.888Z",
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
		"liquidityUsd": 297099.68,
		"hash": "41e1021bf7756c36df8faf80fad37e6fd90da26216e61ee6a4a6b07c0cf5a49c"
	},
	{
		"id": "452f8233b245",
		"ts": "2026-12-20T20:25:30.122Z",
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
		"liquidityUsd": 4350879.24,
		"hash": "452f8233b2454f248aee2824134474f29949d3555297498de2fe46e75b92bd84"
	},
	{
		"id": "676fc0d7f777",
		"ts": "2026-12-20T20:25:30.339Z",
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
		"liquidityUsd": 557163.44,
		"hash": "676fc0d7f777016c6936fa9f9b303c11446954cf0bc2cf5e0035669a532a7103"
	},
	{
		"id": "7052cf730644",
		"ts": "2026-12-20T20:25:30.558Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 686734.39,
		"hash": "7052cf730644101fe09aaba3040b9e6b722a3a2fbd87f67085b2c881cb61f92f"
	},
	{
		"id": "bf7f929133eb",
		"ts": "2026-12-20T16:45:31.639Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"elevated_holder_concentration"
		],
		"liquidityUsd": 71147998.63,
		"hash": "bf7f929133eb2fea9e4df47877c77dcb9be45737e90ff1eb68fc24b7e6da7b27"
	},
	{
		"id": "b5b1f4ae33b8",
		"ts": "2026-12-20T16:45:32.094Z",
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
		"liquidityUsd": 22258493.39,
		"hash": "b5b1f4ae33b813109435a90cfd2120611206a825ca0cc8a628184ae456f91265"
	},
	{
		"id": "cfa38ef55aba",
		"ts": "2026-12-20T16:45:32.378Z",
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
		"liquidityUsd": 290972.71,
		"hash": "cfa38ef55aba59e3fb2007dfbddfa58afb2cd8d703d6166608442f6d4987d4f9"
	}
]
