When Microsoft shut down Skype and retired Skype Credit in May 2025, developers, remote workers, and expats lost the simplest way to dial ordinary PSTN phone numbers (landlines, banks, government offices, 1-800 lines, and airlines) from a laptop without a mobile roaming bill.

Over the past six months, a new category of lightweight WebRTC browser dialers has replaced Skype Out. At [InternationalCall.co](https://internationalcall.co/?utm_source=devto&utm_medium=article&utm_campaign=holiday-peak-2026), we maintain a live 208-country PSTN rate dataset and a free open directory of 900+ verified overseas phone numbers for banks, tax offices, and airlines, exposed both for humans and for AI agents via a zero-auth REST API and Remote MCP server.

## Live December 2026 Per-Minute Benchmark (Browser-Based Calling)

All prices below are verified published per-minute rates in USD (December 2026), comparing InternationalCall.co against four browser-first VoIP peers (StartACall, ZephyPhone, GlobCall, and Webbphone):

| Destination | InternationalCall.co | StartACall (L/M) | GlobCall (L/M) | Webbphone (L/M) |
|---|---|---|---|---|
| United States (+1) | **$0.030/min** | $0.047 | $0.020 | $0.036 |
| Canada (+1) | **$0.030/min** | $0.047 | $0.020 | $0.313 |
| Netherlands (+31) | **$0.046/min** | $0.060 / $0.079 | $0.730 / $0.550 | $0.743 / $0.561 |
| United Kingdom (+44) | **$0.057/min** | $0.053 / $0.099 | $0.030 / $0.060 | $0.040 / $0.065 |
| Romania (+40) | **$0.059/min** | $0.043 / $0.103 | $0.030 / $0.060 | $0.033 / $0.072 |
| Colombia (+57) | **$0.068/min** | $0.221 / $0.121 | $0.140 / $0.080 | $0.148 / $0.083 |
| France (+33) | **$0.073/min** | $0.062 / $0.129 | $0.040 / $0.320 | $0.045 / $0.329 |
| Germany (+49) | **$0.075/min** | $0.092 / $0.134 | $0.060 / $0.750 | $0.065 / $0.761 |
| Italy (+39) | **$0.080/min** | $0.056 / $0.142 | $0.030 / $0.100 | $0.042 / $0.703 |
| Mexico (+52) | **$0.084/min** | $0.054 / $0.151 | $0.030 / $0.090 | $0.040 / $0.103 |
| Spain (+34) | **$0.086/min** | $0.059 / $0.155 | $0.040 / $0.360 | $0.044 / $0.368 |
| India (+91) | **$0.088/min** | $0.221 / $0.158 | $0.140 / $0.100 | $0.148 / $0.110 |
| Hong Kong (+852) | **$0.096/min** | $0.132 / $0.173 | $0.080 / $0.110 | $0.091 / $0.117 |
| Singapore (+65) | **$0.101/min** | $0.135 / $0.183 | $0.080 / $0.120 | $0.093 / $0.124 |
| Poland (+48) | **$0.124/min** | $0.102 / $0.226 | $0.220 / $0.440 | $0.231 / $0.448 |
| Australia (+61) | **$0.129/min** | $0.082 / $0.237 | $0.050 / $0.150 | $0.058 / $0.158 |

The biggest pricing spread in European telecom termination is mobile calling: European mobile calls on InternationalCall.co are **4x to 16x cheaper** than several browser peers (for example, $0.075/min to German mobiles vs $0.75-$0.76/min, and $0.046/min to the Netherlands vs $0.55-$0.74/min).

## Query Live Rates or Overseas Hotlines From Code or AI Agents (No API Key Needed)

If you are building a travel tool, expat assistant, or MCP workflow, both our rate lookup API and Remote MCP server are free and unauthenticated:

```bash
# Look up live per-minute PSTN calling rate for any ISO-2 country code
curl -s "https://internationalcall.co/api/rates/lookup?iso2=DE"

# Look up an exact E.164 phone number
curl -s "https://internationalcall.co/api/rates/lookup?number=%2B18002414141"
```

### Remote MCP Server (Streamable HTTP, Zero Auth)
- **Endpoint:** `https://internationalcall.co/api/mcp`
- **Agent Card:** `https://internationalcall.co/.well-known/agent-card.json`
- **OpenAPI Spec:** `https://internationalcall.co/openapi.json`
- **LLM Index:** `https://internationalcall.co/llms.txt`

The MCP server exposes live rate lookup, dialing-code formatting, carrier roaming cost comparisons, and verified overseas hotline lookup (`find_number_for_callers_abroad`) across 900+ banks, tax agencies, embassies, and airlines.

## Holiday Calling Resources (Christmas & New Year 2026-2027)

- [Live 208-Country Browser Dialer & Rate Calculator](https://internationalcall.co/pricing?utm_source=devto&utm_medium=article&utm_campaign=holiday-peak-2026) ($5 credit valid for 12 months, Apple Pay / Google Pay / Card, no subscription)
- [Christmas Calling Guide (Rates & Best Hours)](https://internationalcall.co/call/christmas-calls-abroad?utm_source=devto&utm_medium=article&utm_campaign=holiday-peak-2026)
- [New Year's Eve 2026-2027 Calling Guide](https://internationalcall.co/call/new-year-calls-abroad?utm_source=devto&utm_medium=article&utm_campaign=holiday-peak-2026)
- [900+ Verified Overseas Bank, Tax & Airline Hotlines (CC BY 4.0)](https://internationalcall.co/call/from-abroad?utm_source=devto&utm_medium=article&utm_campaign=holiday-peak-2026)
