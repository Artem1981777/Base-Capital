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
	"updatedAt": "2026-11-30T14:52:35.493Z",
	"tokensScored": 23807,
	"verdictsIssued": 23807,
	"safe": 20238,
	"risky": 1656,
	"likelyRug": 1913,
	"ticks": 1334
}

export const verdicts: AgentVerdict[] = [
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
	},
	{
		"id": "2160d75fb3b0",
		"ts": "2026-11-30T14:52:33.160Z",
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
		"liquidityUsd": 1413657.59,
		"hash": "2160d75fb3b085952599386fc5e761b96066a8aa323d5f12305c0e22dc8a015e"
	},
	{
		"id": "7770a5147538",
		"ts": "2026-11-30T14:52:33.418Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 705485.69,
		"hash": "7770a514753835b218cabc246ce0ddb460099daeda87caa1c3d1b17507e5e8a7"
	},
	{
		"id": "d52ef035eae3",
		"ts": "2026-11-30T14:52:33.672Z",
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
		"liquidityUsd": 10229.43,
		"hash": "d52ef035eae3022922eaf226332af5d68bd37babecc9878781e6ef57c5c9ab97"
	},
	{
		"id": "0f03f0af18af",
		"ts": "2026-11-30T14:52:33.939Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 636688.74,
		"hash": "0f03f0af18afb942ad4e4a9fc8fe317ad81a68d7541630f5eaee1b851f5f1d61"
	},
	{
		"id": "f571592a464b",
		"ts": "2026-11-30T14:52:34.191Z",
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
		"liquidityUsd": 135040.97,
		"hash": "f571592a464b4de3fa64abcc723f576966855224a3e0f01d80e5443b3baa7833"
	},
	{
		"id": "965c3a037246",
		"ts": "2026-11-30T14:52:34.450Z",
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
		"liquidityUsd": 6841191.54,
		"hash": "965c3a037246fcc87074befbc293de4a79d96d7bcda619b4b74b9cc17bb3e305"
	},
	{
		"id": "0663fb8e3cce",
		"ts": "2026-11-30T14:52:34.728Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4451414.15,
		"hash": "0663fb8e3cce3d7d787d62c2e6c82775e1e566e85dd9226aae502e9aad6a55e6"
	},
	{
		"id": "604741cdacdb",
		"ts": "2026-11-30T14:52:34.984Z",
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
		"liquidityUsd": 586221.82,
		"hash": "604741cdacdb22a6c6a5d45874de2b675cb037cb16b720c06fb45f293d3d5c39"
	},
	{
		"id": "fac854956da3",
		"ts": "2026-11-30T14:52:35.237Z",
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
		"liquidityUsd": 762028.1,
		"hash": "fac854956da371b55949947768fd8ba0eeeb80ae84eece33d29f6f2e55dae3d7"
	},
	{
		"id": "46842b1c413d",
		"ts": "2026-11-30T14:52:35.493Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 671938.27,
		"hash": "46842b1c413de35445171eba7afc460c6bddc283e5f95033d15e6ad0043244f3"
	},
	{
		"id": "d656e23027fc",
		"ts": "2026-11-30T03:55:31.476Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 94486345.77,
		"hash": "d656e23027fcf5236c6811a33cfb5cbd9c41f8e33835a4cf17191e1ec823ade3"
	},
	{
		"id": "4ca5317fb6ea",
		"ts": "2026-11-30T03:55:32.102Z",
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
		"liquidityUsd": 29105919.21,
		"hash": "4ca5317fb6eabd8e06f5312816068b9144aea274a79b65aa0a41439cffeb6863"
	},
	{
		"id": "99af0aef867e",
		"ts": "2026-11-30T03:55:32.360Z",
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
		"liquidityUsd": 348468.71,
		"hash": "99af0aef867e311621b03d52e8a838f8211b1c1043e80446752b6e970b0af596"
	},
	{
		"id": "460762455947",
		"ts": "2026-11-30T03:55:32.605Z",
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
		"liquidityUsd": 3136174.46,
		"hash": "4607624559475d72a1f1be7b211f2e9ec87683326c31157b3e974a0a70d33847"
	},
	{
		"id": "901214617d0b",
		"ts": "2026-11-30T03:55:32.859Z",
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
		"liquidityUsd": 375941.79,
		"hash": "901214617d0b92aa638628bd52eb552b2d5e4ebf314058b7a03198211a8df742"
	},
	{
		"id": "0e9c74d72046",
		"ts": "2026-11-30T03:55:33.098Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 768362.5,
		"hash": "0e9c74d7204630f23449479efe5f016decf69cb0263daeb826c64cc748fe8d93"
	},
	{
		"id": "00209882eadc",
		"ts": "2026-11-30T03:55:33.356Z",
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
		"liquidityUsd": 1952185.35,
		"hash": "00209882eadcf4da26008cfba6d6821e3ac3aa53b168df614b7584094c6ef628"
	},
	{
		"id": "e972e3fecc4b",
		"ts": "2026-11-30T03:55:33.588Z",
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
		"liquidityUsd": 1374320.01,
		"hash": "e972e3fecc4beeb1c5c77d1534839749688be7c983be60548c3e685118f169f4"
	},
	{
		"id": "5133b42e2d94",
		"ts": "2026-11-30T03:55:33.821Z",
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
		"liquidityUsd": 543658.59,
		"hash": "5133b42e2d94649f6d56905a29f0a6011efe15f23f0d32495fa37b929badc17a"
	},
	{
		"id": "d274df674f83",
		"ts": "2026-11-30T03:55:34.328Z",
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
		"liquidityUsd": 238225.45,
		"hash": "d274df674f83ad0cea04c14908327ab7954cd815ad131b55f0868945146ea850"
	},
	{
		"id": "295da86efc0c",
		"ts": "2026-11-30T03:55:34.569Z",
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
		"liquidityUsd": 671502.18,
		"hash": "295da86efc0c364b7e99f0190824128b85f8208f3d797918a8fb751c1609167f"
	},
	{
		"id": "51ffd0b4b646",
		"ts": "2026-11-30T03:55:34.784Z",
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
		"liquidityUsd": 7010878.86,
		"hash": "51ffd0b4b6466184ece962287bda277af4857138341fe08de4923bf939d33b9d"
	},
	{
		"id": "3a9422412f10",
		"ts": "2026-11-30T03:55:35.000Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 705651.75,
		"hash": "3a9422412f10b02eccf2f8ef89f0d886c8cda9763bd20ba8fac91a8c5a2f397e"
	},
	{
		"id": "e888fca7e516",
		"ts": "2026-11-30T03:55:35.216Z",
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
		"liquidityUsd": 138570.03,
		"hash": "e888fca7e516af0580798ee2f137596838aae8e46bc0248e52cd4f492439e694"
	},
	{
		"id": "3a999b16d941",
		"ts": "2026-11-30T03:55:35.432Z",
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
		"liquidityUsd": 778112.48,
		"hash": "3a999b16d9418f43d237ae6dc6f856a26f1ebebb1903bf7acb9d735d1f12a79d"
	},
	{
		"id": "912933d70c3f",
		"ts": "2026-11-30T03:55:35.649Z",
		"symbol": "EDEL",
		"token": "0xFb31f85A8367210B2e4Ed2360D2dA9Dc2D2Ccc95",
		"score": 75,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.5,
		"flags": [
			"low_liquidity",
			"security_check_unavailable"
		],
		"liquidityUsd": 9943.27,
		"hash": "912933d70c3fdce03014683c4cbbfd8b9808822c0c6270ff1dc11f471ef9156a"
	},
	{
		"id": "3ba2efd574e7",
		"ts": "2026-11-30T03:55:35.894Z",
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
		"liquidityUsd": 609041.83,
		"hash": "3ba2efd574e7f2b4875b8af9b3dd9f651f80125fe742ced6895e211dd3b64af2"
	},
	{
		"id": "7abdce8aab40",
		"ts": "2026-11-30T03:55:36.108Z",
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
		"liquidityUsd": 1939336.32,
		"hash": "7abdce8aab4024e0a1632f418485094b9181c0922ca99509d6486370a2450c1a"
	},
	{
		"id": "182029a336f4",
		"ts": "2026-11-30T03:55:36.326Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3907635.04,
		"hash": "182029a336f4b37a4dc0aa2cd8e65f528018d8cfaa6cb7308f85a2e9cbccf49b"
	},
	{
		"id": "328cd8e0ca59",
		"ts": "2026-11-30T03:55:36.540Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 672347.29,
		"hash": "328cd8e0ca591d903ae607ea4d1a1fd7791c0e1cc93f1663ecb8e5cbd5c34668"
	},
	{
		"id": "b80a44a8a116",
		"ts": "2026-11-29T22:05:02.298Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 92785657.42,
		"hash": "b80a44a8a116a4120db08b8a02055563121d9f8cb3a822c0903f9365bdd3e10d"
	},
	{
		"id": "c5459aa54579",
		"ts": "2026-11-29T22:05:02.640Z",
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
		"liquidityUsd": 28504916.39,
		"hash": "c5459aa54579e5325d3580cb2d8be6b2e7cbfa3c79a43d1b3f948e6f6c6f98ab"
	},
	{
		"id": "a266d95328fa",
		"ts": "2026-11-29T22:05:03.230Z",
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
		"liquidityUsd": 346719.78,
		"hash": "a266d95328fa36204bc3380d35b35e7b5a2089719761d51835a7e23647cb1895"
	},
	{
		"id": "4bf09f6cf451",
		"ts": "2026-11-29T22:05:03.545Z",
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
		"liquidityUsd": 3097388.49,
		"hash": "4bf09f6cf451ec1ba2085f73a94c02f8d84fdd3aa2da3430ecce4056d633d4a5"
	},
	{
		"id": "d8f3e8214950",
		"ts": "2026-11-29T22:05:03.850Z",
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
		"liquidityUsd": 370100.21,
		"hash": "d8f3e8214950c9e84f599b0c042b6ce3bc8deaaf412db599128dea9079b7d72c"
	},
	{
		"id": "c3cde4e0867e",
		"ts": "2026-11-29T22:05:04.155Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 757503.61,
		"hash": "c3cde4e0867e080fdfb88bbe521949ae6d7d181ba06c476f76afb8b2d8ef9ea3"
	},
	{
		"id": "aca217e2cae5",
		"ts": "2026-11-29T22:05:04.462Z",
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
		"liquidityUsd": 1902362.68,
		"hash": "aca217e2cae5f2e62ab08fffaf1ad95678ee78a91051ea15cc2fe5cad99e1987"
	},
	{
		"id": "3b5d64f8416c",
		"ts": "2026-11-29T22:05:04.764Z",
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
		"liquidityUsd": 1416205.96,
		"hash": "3b5d64f8416c4a53eec43b42ef2804d1b118b29c4a7bb1098bcc11ef8f056d01"
	},
	{
		"id": "6267a5512752",
		"ts": "2026-11-29T22:05:05.064Z",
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
		"liquidityUsd": 667410.47,
		"hash": "6267a55127527b5ce1874c4bed51bcbf36fb8283a3017e1b83b2d16c3a18afc9"
	},
	{
		"id": "0ff9f7a2aeca",
		"ts": "2026-11-29T22:05:05.384Z",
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
		"liquidityUsd": 6913740.93,
		"hash": "0ff9f7a2aecab34be94f8018c872166d99ea87461aacb2c67516737bcf61afc2"
	},
	{
		"id": "f08540d71048",
		"ts": "2026-11-29T22:05:05.673Z",
		"symbol": "SOGNI",
		"token": "0xE014d2A4da6E450f21b5050120D291e63c8940FD",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 538748.42,
		"hash": "f08540d71048d5151ebfc1e24e7d416d24bb7afeb941b4394d02bf19940eac7d"
	},
	{
		"id": "3f28858e77d0",
		"ts": "2026-11-29T22:05:05.961Z",
		"symbol": "SOL",
		"token": "0x311935Cd80B76769bF2ecC9D8Ab7635b2139cf82",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 692825.25,
		"hash": "3f28858e77d0e988caaa655b7a81b5da40450707021495679ce63cd843f2b8fc"
	},
	{
		"id": "c7172578a093",
		"ts": "2026-11-29T22:05:06.250Z",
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
		"liquidityUsd": 139511.1,
		"hash": "c7172578a09318cff15f40eae2065293c1c4b39ab74950f7b0775de7ac788f1f"
	},
	{
		"id": "8e36c5d7e020",
		"ts": "2026-11-29T22:05:06.538Z",
		"symbol": "EDEL",
		"token": "0xFb31f85A8367210B2e4Ed2360D2dA9Dc2D2Ccc95",
		"score": 75,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.5,
		"flags": [
			"low_liquidity",
			"security_check_unavailable"
		],
		"liquidityUsd": 9789.04,
		"hash": "8e36c5d7e020c7dfffa047134c62de2418347f46d864be110987014cabeebd05"
	},
	{
		"id": "e98e4b1ad53f",
		"ts": "2026-11-29T22:05:06.822Z",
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
		"liquidityUsd": 786961.26,
		"hash": "e98e4b1ad53f7af9531d6c5dd091c0b3c9bfd9b45f26f8672accf7800e77ec4c"
	},
	{
		"id": "bce9991ad096",
		"ts": "2026-11-29T22:05:07.109Z",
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
		"liquidityUsd": 1902166.43,
		"hash": "bce9991ad096e071aeadbb5c8d44301de3cbb6d89584eeca96200f87f7794605"
	},
	{
		"id": "2b6522d901a5",
		"ts": "2026-11-29T22:05:07.394Z",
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
		"liquidityUsd": 1291364.06,
		"hash": "2b6522d901a5e2d3435141589d7b15f1d076e818a06bbb7523485d81c2af58d7"
	},
	{
		"id": "9c933e6e8067",
		"ts": "2026-11-29T22:05:07.676Z",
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
		"liquidityUsd": 598729.51,
		"hash": "9c933e6e8067c8082dabfd102af6795d6d93dca27d45b20a71f70b2fa80c6880"
	},
	{
		"id": "f1df51051a8d",
		"ts": "2026-11-29T22:05:07.957Z",
		"symbol": "xdp",
		"token": "0x07b3D902783c3C12b077508c3B5c00113d1291D0",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 669983.36,
		"hash": "f1df51051a8daa1f1d8dc7ac6e4c0507fc5214cc142117e8d819141acaf1a104"
	},
	{
		"id": "9c19807e6d20",
		"ts": "2026-11-29T22:05:08.242Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2441920.35,
		"hash": "9c19807e6d20805d2335fa4add2748d52157e61c374c10df7d37cd87c86dcf90"
	},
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
	}
]
