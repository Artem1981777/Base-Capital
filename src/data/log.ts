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
	"updatedAt": "2027-01-02T04:43:25.356Z",
	"tokensScored": 25627,
	"verdictsIssued": 25627,
	"safe": 21715,
	"risky": 1797,
	"likelyRug": 2115,
	"ticks": 1428
}

export const verdicts: AgentVerdict[] = [
	{
		"id": "9746a9346c3d",
		"ts": "2027-01-02T04:43:21.581Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 70684730.62,
		"hash": "9746a9346c3d529acce7762c5ce1062f2d6075c253becaf5f4d217878ce9ab93"
	},
	{
		"id": "7352b14017b2",
		"ts": "2027-01-02T04:43:21.821Z",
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
		"liquidityUsd": 25275607.43,
		"hash": "7352b14017b2b07b77264510565fc4e62d7f3d869ad79f9bf84ee7c2c46be257"
	},
	{
		"id": "3c1f4a58a5bc",
		"ts": "2027-01-02T04:43:22.031Z",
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
		"liquidityUsd": 261787.26,
		"hash": "3c1f4a58a5bc71b84d22793cae9fc04fc5f196cbec48214ae3c0ec93d08ab51d"
	},
	{
		"id": "e054c10cc703",
		"ts": "2027-01-02T04:43:22.241Z",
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
		"liquidityUsd": 2358667.16,
		"hash": "e054c10cc70394001703492addd97f239b6f36dc678c670169ba2080b930bfcb"
	},
	{
		"id": "a3abfcf34d32",
		"ts": "2027-01-02T04:43:22.490Z",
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
		"liquidityUsd": 204862.49,
		"hash": "a3abfcf34d3234d5dc32625af9a695b5b9767e82adb9889f03ca242e90147f5f"
	},
	{
		"id": "f12f1e07a54d",
		"ts": "2027-01-02T04:43:22.695Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 668247.88,
		"hash": "f12f1e07a54d415c51a128e7e2f174c42f6f6c6b837f6287aad91dfd5217f255"
	},
	{
		"id": "8bdf33d10212",
		"ts": "2027-01-02T04:43:22.900Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4305738.78,
		"hash": "8bdf33d10212df9f8ac8931da02c3524b530a626fc7b586da76f743c239befd3"
	},
	{
		"id": "aded5c943851",
		"ts": "2027-01-02T04:43:23.107Z",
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
		"liquidityUsd": 2594310.61,
		"hash": "aded5c943851cbd8d0d55733eeae34a3937ff745a718dc65307b383f04bbb2e8"
	},
	{
		"id": "1d0b4e1d4ea6",
		"ts": "2027-01-02T04:43:23.295Z",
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
		"liquidityUsd": 7932959.36,
		"hash": "1d0b4e1d4ea65c3f27965625b8721afd4364d068640b5b203166c04eb94fcf13"
	},
	{
		"id": "c325ab9da9e5",
		"ts": "2027-01-02T04:43:23.507Z",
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
		"liquidityUsd": 127395.29,
		"hash": "c325ab9da9e5c4e0d7a60ace1741013763c90d6b213d108dc6e1abba28844005"
	},
	{
		"id": "f07a67919605",
		"ts": "2027-01-02T04:43:23.703Z",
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
		"liquidityUsd": 423125.33,
		"hash": "f07a679196053cccfa98d730abe6b69a0f69c90330254e9bf23f3ea52c7f437c"
	},
	{
		"id": "fa7f8e9dc195",
		"ts": "2027-01-02T04:43:23.906Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1744674.96,
		"hash": "fa7f8e9dc1957d8f7e92ad9e77fb26a0c1f901d028668d6695ad9f700f181495"
	},
	{
		"id": "9f8013bbbac1",
		"ts": "2027-01-02T04:43:24.112Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 197449.76,
		"hash": "9f8013bbbac1b0ab8a5ad8c23e94f296c15aa2d50888898a2ca2500cfacb8684"
	},
	{
		"id": "b7e574758fca",
		"ts": "2027-01-02T04:43:24.349Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 796411.62,
		"hash": "b7e574758fca8f9c7df31afc35ab7e666bf00b374dcda5c27e461f4fa844a9c4"
	},
	{
		"id": "291a63343819",
		"ts": "2027-01-02T04:43:24.548Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 3580770.01,
		"hash": "291a6334381969efa3e9e906a775bdc090d4f250cdf719e4e7cc63e02242defe"
	},
	{
		"id": "b66873b6578b",
		"ts": "2027-01-02T04:43:24.741Z",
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
		"liquidityUsd": 4305687.12,
		"hash": "b66873b6578be792da468021bfbd2af992cee2213d84e26aed3b44f83b973253"
	},
	{
		"id": "8ad4cd629d7d",
		"ts": "2027-01-02T04:43:24.931Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 211933.73,
		"hash": "8ad4cd629d7d7e4c7ea7bdbcc1c0219ac51a400fb0cace5d9696a7c1244599c4"
	},
	{
		"id": "4baa0b974f03",
		"ts": "2027-01-02T04:43:25.167Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 564085.27,
		"hash": "4baa0b974f030dcb275fdf00330f6c2c324950860fa921d48c9ea6b4301992a5"
	},
	{
		"id": "ef0ea7a17e7d",
		"ts": "2027-01-02T04:43:25.356Z",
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
		"liquidityUsd": 504135.56,
		"hash": "ef0ea7a17e7d1ad56275437497278bd86cc01a4a9fdadab0cedc0a1e5f00f472"
	},
	{
		"id": "16470225cffa",
		"ts": "2027-01-01T23:13:03.405Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 71548698.83,
		"hash": "16470225cffa06b78bf909cbb434e77f67354537b863979e4efb1fa87dfdfa34"
	},
	{
		"id": "8b617d2c98a6",
		"ts": "2027-01-01T23:13:03.661Z",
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
		"liquidityUsd": 25460456.24,
		"hash": "8b617d2c98a69bad2fb1e42e2ca214b95a6d7683ace9620f5aa1f1c9b3fc8fef"
	},
	{
		"id": "55188437d155",
		"ts": "2027-01-01T23:13:03.911Z",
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
		"liquidityUsd": 264221.74,
		"hash": "55188437d1551c5f4f57a4ef3f6e9ef9e344d869aa898ee94381b9e5dbcec2f9"
	},
	{
		"id": "2f304ce4312b",
		"ts": "2027-01-01T23:13:04.163Z",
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
		"liquidityUsd": 2390035.95,
		"hash": "2f304ce4312bdb2114f48e26ae24eb9005378704278959422556d53b1a1b2a53"
	},
	{
		"id": "09c0c9329401",
		"ts": "2027-01-01T23:13:04.409Z",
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
		"liquidityUsd": 208397.37,
		"hash": "09c0c9329401d83536887d99eba48d99a8649ea22962791b3efb1b4f05c58544"
	},
	{
		"id": "5daec5ed1b53",
		"ts": "2027-01-01T23:13:04.674Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 685406.28,
		"hash": "5daec5ed1b531725a97ea26d3f4803305955953e7bfee27412f94ece9da19bc4"
	},
	{
		"id": "44c012653e41",
		"ts": "2027-01-01T23:13:04.918Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4240353.81,
		"hash": "44c012653e41cbab7d29f2266b1f8a4a48b40795c0a451e3a2cd34b254f80a83"
	},
	{
		"id": "23496cb32f39",
		"ts": "2027-01-01T23:13:05.166Z",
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
		"liquidityUsd": 2599772.38,
		"hash": "23496cb32f3924c909877f3767fe166a469c4ba2179dbe0458bb28f3178d7f76"
	},
	{
		"id": "878817e6f02a",
		"ts": "2027-01-01T23:13:05.430Z",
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
		"liquidityUsd": 8041142.8,
		"hash": "878817e6f02a55de60c2219d09ad8c2691be70ecee8e70975596d82f5b9db7e1"
	},
	{
		"id": "17ad10218cbc",
		"ts": "2027-01-01T23:13:05.694Z",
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
		"liquidityUsd": 129413.1,
		"hash": "17ad10218cbcdea76a43165827ef56a61f0c6d62e462a324e81e3034c3d17e19"
	},
	{
		"id": "9dd986bb7943",
		"ts": "2027-01-01T23:13:05.948Z",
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
		"liquidityUsd": 439357.14,
		"hash": "9dd986bb7943923075a063e835038e643da968bfe336f134da17b2684331196c"
	},
	{
		"id": "810ee71df0ec",
		"ts": "2027-01-01T23:13:06.175Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1778752.55,
		"hash": "810ee71df0ec721b05a292a0496652cbd48f8dbb2ce0a7b0aff6f12d800b38a3"
	},
	{
		"id": "d7d19f8c4134",
		"ts": "2027-01-01T23:13:06.437Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 2703565.06,
		"hash": "d7d19f8c41348a9da0e4f717be2837ba77de362d98e0b4141c5c41272a88bb43"
	},
	{
		"id": "cdfa1ff481dc",
		"ts": "2027-01-01T23:13:06.669Z",
		"symbol": "doginme",
		"token": "0x6921B130D297cc43754afba22e5EAc0FBf8Db75b",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 812005.08,
		"hash": "cdfa1ff481dcce5c97d7b3c5762fe876104cf3d1b7cf92a9c07000dded4c6efd"
	},
	{
		"id": "4bb8803fe5c4",
		"ts": "2027-01-01T23:13:06.900Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 202872.19,
		"hash": "4bb8803fe5c424a5cca05f558cf9156fd90bca7630c5d4a2ac8c661120ff90c9"
	},
	{
		"id": "b9d943b702de",
		"ts": "2027-01-01T23:13:07.150Z",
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
		"liquidityUsd": 4244627.33,
		"hash": "b9d943b702de94eeb6b325ab645aa5ee700c9157da3c6b925eabb9813163e049"
	},
	{
		"id": "264e034e8f10",
		"ts": "2027-01-01T23:13:07.377Z",
		"symbol": "AVNT",
		"token": "0x696F9436B67233384889472Cd7cD58A6fB5DF4f1",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 338091.52,
		"hash": "264e034e8f107ae328e94215163d12261289ba50158534bbb60f509aad72318a"
	},
	{
		"id": "be76822b91c5",
		"ts": "2027-01-01T23:13:07.611Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 216650.79,
		"hash": "be76822b91c508a386187041a06af986bb2c58b5212344fe423bce0657b29c4f"
	},
	{
		"id": "66d767d4e7f7",
		"ts": "2027-01-01T23:13:07.839Z",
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
		"liquidityUsd": 1355061.28,
		"hash": "66d767d4e7f7bb6ace7515c3272a079db9a9ee65f4ec8e030db1d24940c14b31"
	},
	{
		"id": "7737b7d6beaa",
		"ts": "2027-01-01T17:55:12.487Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 74329898.95,
		"hash": "7737b7d6beaa15dbd0a19ae0961a56e97377ace9c33a93f6f3d2e7a1cc543e96"
	},
	{
		"id": "2bf489e5dc8c",
		"ts": "2027-01-01T17:55:12.825Z",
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
		"liquidityUsd": 26441572.54,
		"hash": "2bf489e5dc8c42922d07ef694837683e710b38cc34c06f30bda1031d816850cc"
	},
	{
		"id": "30ac86bbe490",
		"ts": "2027-01-01T17:55:13.032Z",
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
		"liquidityUsd": 275369.47,
		"hash": "30ac86bbe490a4096c3121276e7090ea2485dc4687dd745e2bf477efb351e486"
	},
	{
		"id": "29ab5994bd41",
		"ts": "2027-01-01T17:55:13.229Z",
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
		"liquidityUsd": 2447805.12,
		"hash": "29ab5994bd419b719580234f74b7ec6b0182c642aa853a8c5daa3af2180cac1d"
	},
	{
		"id": "696d6a6a6976",
		"ts": "2027-01-01T17:55:13.468Z",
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
		"liquidityUsd": 219782.55,
		"hash": "696d6a6a69760f8ac2b875bd018ce8e8c25abb310a8a6d910f9da5d57f70394c"
	},
	{
		"id": "9fb167a5e3d9",
		"ts": "2027-01-01T17:55:13.681Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 715738.3,
		"hash": "9fb167a5e3d93a22469422d9d7319353bd97ddc3dfcedcc1a59c870aee5e69e5"
	},
	{
		"id": "63087515c3d3",
		"ts": "2027-01-01T17:55:14.001Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4413220.42,
		"hash": "63087515c3d39b860770e64338b3aa00672dfc8bb182cb45ffa75129984b9275"
	},
	{
		"id": "80bfa9d9ae78",
		"ts": "2027-01-01T17:55:14.229Z",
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
		"liquidityUsd": 2703196.17,
		"hash": "80bfa9d9ae787f6f5e7ed8e418166e84d03eb65e321581fe1f71be2d037b2387"
	},
	{
		"id": "cb98e11c239b",
		"ts": "2027-01-01T17:55:14.454Z",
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
		"liquidityUsd": 133199.67,
		"hash": "cb98e11c239b72f6d4ac259bc37f6cb90ea5f5185c4de67667d509fb576ad5ac"
	},
	{
		"id": "13239e6374b4",
		"ts": "2027-01-01T17:55:14.680Z",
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
		"liquidityUsd": 8460921.53,
		"hash": "13239e6374b4c8e7db42e030a0d6edeca93a153f22892ce831e01ce7b0f40e7c"
	},
	{
		"id": "22f210eb40d6",
		"ts": "2027-01-01T17:55:14.882Z",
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
		"liquidityUsd": 441135.38,
		"hash": "22f210eb40d601d25361db02813bd77e0b750aa82c61e7805adad5b7d31606c2"
	},
	{
		"id": "00d98356289e",
		"ts": "2027-01-01T17:55:15.073Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4270259.67,
		"hash": "00d98356289e6c825916f3041fbecee07d292104ccec5d866ac2b6462bed40f2"
	},
	{
		"id": "d0749ca5cb8e",
		"ts": "2027-01-01T17:55:15.295Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1875285.62,
		"hash": "d0749ca5cb8eb6ded57af9532ece5cec1500b61add8fb496c3d5829d87fae296"
	},
	{
		"id": "fe704d1f93f9",
		"ts": "2027-01-01T17:55:15.541Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 218412.43,
		"hash": "fe704d1f93f956619e80c08373a9d64e2f0384b2400f5de38d7f531135c3d03f"
	},
	{
		"id": "1b5296554193",
		"ts": "2027-01-01T17:55:15.751Z",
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
		"liquidityUsd": 4411746.06,
		"hash": "1b52965541935015db7371e1fa4f88a1286b18bd188d287cedb25a364f2c7160"
	},
	{
		"id": "9ab8493a3c59",
		"ts": "2027-01-01T17:55:16.003Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 219684.69,
		"hash": "9ab8493a3c598698331185fb3488781c0b9f00a51884257ab485dd61fde1447c"
	},
	{
		"id": "bf00a226977d",
		"ts": "2027-01-01T17:55:16.272Z",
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
		"liquidityUsd": 1275616.06,
		"hash": "bf00a226977d3c84aa504a4ae94b614664606e3330b45adc85c8851b269a54a4"
	},
	{
		"id": "db69204826a0",
		"ts": "2027-01-01T17:55:16.559Z",
		"symbol": "ELSA",
		"token": "0x29cC30f9D113B356Ce408667aa6433589CeCBDcA",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 576428.57,
		"hash": "db69204826a0faad55956c3ce69b2fb5ccd965c541d38c4e7f6a62de9c1e137e"
	},
	{
		"id": "65897f3b2e63",
		"ts": "2027-01-01T17:55:16.873Z",
		"symbol": "AVNT",
		"token": "0x696F9436B67233384889472Cd7cD58A6fB5DF4f1",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 361680.13,
		"hash": "65897f3b2e633d633b8b04aa090f9642c9f74373905660b368765939e038eefb"
	},
	{
		"id": "0056dd2584e9",
		"ts": "2027-01-01T17:55:17.081Z",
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
		"liquidityUsd": 1478680.46,
		"hash": "0056dd2584e9b6f399771b0393ea734d3d369c33b087c4a5cf53d469d4125625"
	},
	{
		"id": "19de4261bd99",
		"ts": "2027-01-01T09:14:53.887Z",
		"symbol": "WETH",
		"token": "0x4200000000000000000000000000000000000006",
		"score": 92,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.84,
		"flags": [
			"high_holder_concentration"
		],
		"liquidityUsd": 73708522.15,
		"hash": "19de4261bd99da57746cb7dc1e9f3c6e1553890ff4faaf5d832cd87ad6c3c95c"
	},
	{
		"id": "dd8a6fd33be8",
		"ts": "2027-01-01T09:14:54.164Z",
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
		"liquidityUsd": 26509510.33,
		"hash": "dd8a6fd33be88d718ceb6b77f7af4be6936655cc64b4ad78d076d3733a9241fb"
	},
	{
		"id": "b739e6926fe8",
		"ts": "2027-01-01T09:14:54.410Z",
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
		"liquidityUsd": 268671.65,
		"hash": "b739e6926fe8d50e6b1784ed8fb5a1c8b914ed35d6d87077ce6a4f52ecfc8a56"
	},
	{
		"id": "0e909a15aea0",
		"ts": "2027-01-01T09:14:54.651Z",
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
		"liquidityUsd": 2416835.59,
		"hash": "0e909a15aea099aa7591514c3ccfc6282a7ed9376008eb720194e9467757ba31"
	},
	{
		"id": "c497254ec983",
		"ts": "2027-01-01T09:14:54.960Z",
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
		"liquidityUsd": 217958.46,
		"hash": "c497254ec98344f2719d9ccce94309b1394e5fb412569664a9008ca915c94bc7"
	},
	{
		"id": "27ec35ec1cd7",
		"ts": "2027-01-01T09:14:55.222Z",
		"symbol": "BRETT",
		"token": "0x532f27101965dd16442E59d40670FaF5eBB142E4",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [],
		"liquidityUsd": 692787.66,
		"hash": "27ec35ec1cd7aa155a1bc2a18ba9558a6964aeea8d4411aaf55a26d5f9b61caf"
	},
	{
		"id": "15ed9b89d59b",
		"ts": "2027-01-01T09:14:55.473Z",
		"symbol": "USDC",
		"token": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"owner_not_renounced"
		],
		"liquidityUsd": 4416107.52,
		"hash": "15ed9b89d59bd9812ffebc08a105599e66014b7fb3e2f8676f72b45ae55763a7"
	},
	{
		"id": "3f3f245c8320",
		"ts": "2027-01-01T09:14:55.742Z",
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
		"liquidityUsd": 2688071.73,
		"hash": "3f3f245c8320acceedba5be55529ce04790a04a8273b5ffd45cb28b50a01049b"
	},
	{
		"id": "53de070d51bc",
		"ts": "2027-01-01T09:14:55.986Z",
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
		"liquidityUsd": 454517.65,
		"hash": "53de070d51bc794e7b11be8213ce50c5ad84f17e69533fee2a34629073003c5f"
	},
	{
		"id": "782382623d19",
		"ts": "2027-01-01T09:14:56.228Z",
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
		"liquidityUsd": 130233.27,
		"hash": "782382623d19122f992ac6143739d9850497f6b9bbb81a354bec11d07c4644b1"
	},
	{
		"id": "10feaf84e97c",
		"ts": "2027-01-01T09:14:56.483Z",
		"symbol": "DRB",
		"token": "0x3ec2156D4c0A9CBdAB4a016633b7BcF6a8d68Ea2",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 848252.99,
		"hash": "10feaf84e97c32c8962d0ec4ffd58c5a9540d8182f06b4a4c558c4cb19e4f548"
	},
	{
		"id": "5e80e8cfce58",
		"ts": "2027-01-01T09:14:56.709Z",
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
		"liquidityUsd": 8020666.31,
		"hash": "5e80e8cfce58973bba377184a27e1ca85cbf8758f7791d212d1db3bcbe7334d3"
	},
	{
		"id": "41e3729b5cbc",
		"ts": "2027-01-01T09:14:56.936Z",
		"symbol": "AERO",
		"token": "0x3f5bF3EdAc59d650D8fDf9657a71F2f904A3a4Ee",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 4209833.15,
		"hash": "41e3729b5cbc3aded3766265540af94aedb20339ef9e7900973988ffc069a561"
	},
	{
		"id": "3423ae5f5647",
		"ts": "2027-01-01T09:14:57.190Z",
		"symbol": "KTA",
		"token": "0xc0634090F2Fe6c6d75e61Be2b949464aBB498973",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 1885976.37,
		"hash": "3423ae5f5647578fe2c5e2c6f96872760c0faeb9f3aabcfee218477dafc79885"
	},
	{
		"id": "eb31cdab6df7",
		"ts": "2027-01-01T09:14:57.420Z",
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
		"liquidityUsd": 35977.73,
		"hash": "eb31cdab6df74e78105ff805fa726629963288ab5e18b09bf9aad4c036acfc9a"
	},
	{
		"id": "3a0dc58f7b83",
		"ts": "2027-01-01T09:14:57.646Z",
		"symbol": "noice",
		"token": "0x9Cb41FD9dC6891BAe8187029461bfAADF6CC0C69",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 215682.14,
		"hash": "3a0dc58f7b8389b34d2e01d40e5e763e9547af573c0a03319ee5f61363b92f32"
	},
	{
		"id": "aba1fbf6c247",
		"ts": "2027-01-01T09:14:57.906Z",
		"symbol": "PLAY",
		"token": "0x853a7c99227499DbA9dB8C3A02aA691aFDeBf841",
		"score": 100,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 1,
		"flags": [
			"security_check_unavailable"
		],
		"liquidityUsd": 222302.12,
		"hash": "aba1fbf6c247cfb3386689a5eaecc2e01e35a7660d506a34b2deefdc3d583173"
	},
	{
		"id": "14ecf84b0014",
		"ts": "2027-01-01T09:14:58.163Z",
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
		"liquidityUsd": 263050.03,
		"hash": "14ecf84b0014069417bbaf9e5cdee468a0280c9b846bdbfdfaad090346832d92"
	},
	{
		"id": "04fa13f6e373",
		"ts": "2027-01-01T09:14:58.420Z",
		"symbol": "AVNT",
		"token": "0x696F9436B67233384889472Cd7cD58A6fB5DF4f1",
		"score": 96,
		"rating": "low",
		"verdict": "SAFE",
		"confidence": 0.92,
		"flags": [
			"security_check_unavailable",
			"owner_not_renounced"
		],
		"liquidityUsd": 361297.03,
		"hash": "04fa13f6e373f588f62368635b2641cafcd752c52e36ef41441e0c75567f67c4"
	},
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
	}
]
