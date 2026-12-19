/* =============================================================
   ASCEND MARKETS - POSTS
   This file holds the notes and nothing else. To publish the
   weekly note, copy the template below, paste it at the TOP of
   the POSTS array and fill it in. See PUBLISHING.md for detail.

   TEMPLATE
   ---------------------------------------------------------------
  {
    slug: "short-url-name",                 // lowercase, hyphens, never change it after publishing
    title: "The headline of the note",
    date: "2026-10-19",                     // YYYY-MM-DD, the Monday of the week you publish
    section: "equities",                    // equities | fx | fixedincome | derivatives | commodities | realestate | macro | editorial
    author: "theo",                         // theo | christian | both
    tags: ["Earnings", "US"],               // one to three short labels
    summary: "One or two sentences that tell the reader what the note covers.",
    body: `
The opening paragraph sets up the story in plain terms.

## The story

What happened, with the detail that matters.

## The numbers

| Measure | Latest | Prior |
| --- | ---: | ---: |
| Example | 4.25% | 4.00% |

## Why it matters

Who is affected, and what the move says about the wider market.

## What we're watching

- The first signal that would confirm the view.
- The data point that would challenge it.

> A pull quote for the single idea the note turns on.
`
  },
   --------------------------------------------------------------- */

const POSTS = [
  {
    slug: "bitcoin-crash-insurance-overpriced",
    title: "Bitcoin's crash insurance is priced for a fall that has already happened",
    date: "2026-12-19",
    section: "derivatives",
    author: "theo",
    tags: ["Bitcoin", "Options", "Futures"],
    dataAsOf: "19 December 2026",
    summary: "With Bitcoin 62% below its record and fear near its floor, put options carry a heavy premium while futures carry almost none, so I would hold exposure through futures and hedge with put spreads, not outright puts.",
    body: `
**In one sentence:** with Bitcoin 62% below its record and fear near its floor, put options carry a heavy premium while futures carry almost none, so I would hold exposure through futures and hedge with put spreads, not outright puts.

## 1. The story

Bitcoin traded at about $47,255 on Saturday 19 December, 62.5% below its record of $126,080 set on 6 October 2025 [[1]](https://financefeeds.com/bitcoin-price-47255-saturday-7-percent-jump-in-extreme-fear-bull-51000-bear-43600/). It was down 49.2% for 2026 at the 17 December close and touched a low of about $40,800 on 5 December [[2]](https://admiralmarkets.com/analytics/traders-blog/bitcoin-price-today-18-december-2026).

Three forces drove the fall. The Fed raised rates by a quarter point to 4.00% to 4.25% on 9 December and projected two more rises in 2027 [[3]](https://stockanalysis.com/news/fed-raises-rates-december-2026/). US spot Bitcoin ETFs lost about $7.78bn over six straight weeks, took in $571m in the week to 11 December [[4]](https://news.bitcoin.com/bitcoin-etf/571-million-flows-bitcoin-etfs-after-7-8-billion-exodus/), then lost $902.4m in the week to 18 December [[5]](https://crypto.news/crypto-etf-outflows-bitcoin-ethereum-december-18-2026). Leveraged buyers were forced out along the way: about $719m of positions were liquidated in 24 hours on 15 December, more than $647m of them longs [[2]](https://admiralmarkets.com/analytics/traders-blog/bitcoin-price-today-18-december-2026).

The Crypto Fear and Greed Index reads 12 out of 100 [[1]](https://financefeeds.com/bitcoin-price-47255-saturday-7-percent-jump-in-extreme-fear-bull-51000-bear-43600/). About 210,000 BTC of options, worth roughly $9.9bn at today's price, expire on Deribit on Christmas Day [[6]](https://castlelabs.io/research/topics/predictions).

<figure class="chart"><img src="assets/data/blog-8/c01-etf-daily-flows.png" alt="Bar chart of daily net flows into US spot Bitcoin ETFs from 7 to 18 December 2026. Three days of inflows totalling about $809m were followed by six straight days of outflows, leaving the week to 11 December at plus $571m and the week to 18 December at minus $902m. Source: Farside data via Admiral Markets and crypto.news." width="760" height="428" loading="lazy" style="width:100%;height:auto"></figure>

## 2. The numbers

Options and futures are sending opposite signals: protection against a further fall is expensive, while leverage on the way up is close to free.

| Measure | Latest | Context |
| --- | --- | --- |
| Bitcoin price | $47,255 (19 Dec) | 62.5% below the record; 2026 low about $40,800 [[1]](https://financefeeds.com/bitcoin-price-47255-saturday-7-percent-jump-in-extreme-fear-bull-51000-bear-43600/) [[2]](https://admiralmarkets.com/analytics/traders-blog/bitcoin-price-today-18-december-2026) |
| US spot ETF flows | -$902.4m (week to 18 Dec) | $1.71bn out so far in December, after about $6.2bn in November [[5]](https://crypto.news/crypto-etf-outflows-bitcoin-ethereum-december-18-2026) |
| 30-day implied volatility (DVOL) | 66.1 (18 Dec) | About 3.5% a day; down from a peak near 139 in early December [[6]](https://castlelabs.io/research/topics/predictions) [[7]](https://primexbt.com/news/bitcoin-options-traders-keep-paying-for-put-protection-ahead-of-9-8b-christmas-e/) |
| Put premium, Christmas expiry | -20.1 points (reported 14 Dec) | The 25-delta risk reversal: puts cost about 20 volatility points more than matching calls [[7]](https://primexbt.com/news/bitcoin-options-traders-keep-paying-for-put-protection-ahead-of-9-8b-christmas-e/) |
| Futures basis, December contract | 1.4% to 4.5% a year across exchanges (4 Dec) | 2026 median 3.8%, against 10.4% in 2024; Fed funds at 4.00% to 4.25% [[8]](https://algosys.ai/academy/trading/bitcoin-futures-basis) |

Three details sharpen the picture.

- **The crash premium is higher than in past crises.** A BitGo report on 18 December found the 90-day put skew, adjusted for volatility, above its peaks in five earlier stress events, including the FTX collapse in 2022 [[9]](https://crypto.news/bitcoin-options-put-skew-quantum-risk-bitgo/). On 6 December, puts 20% below the market traded at 118% implied volatility against 86% for calls 20% above it [[10]](https://cryptoslate.com/bitcoins-8-6-billion-christmas-options-expiry-carries-a-downside-premium/).
- **The $45,000 strike is the crowded one.** On 12 December the Christmas expiry held 7,373 BTC of puts there against 385 BTC of calls, a ratio of 19 to 1 [[11]](https://finance.biggo.com/news/1fd32649-6a79-4852-b2d3-57ef3819d4ef).
- **Futures pay almost no premium for leverage.** On most exchanges the basis sits at or below the Fed funds rate, so a futures long costs about the same to carry as holding dollars. The median on Binance's quarterly contract was 10.4% in 2024 and is 3.8% this year [[8]](https://algosys.ai/academy/trading/bitcoin-futures-basis).

<figure class="chart"><img src="assets/data/blog-8/c02-futures-basis-by-year.png" alt="Bar chart of the median annualised basis of Binance's front quarterly Bitcoin future by year: 10.8% in 2020, 12.9% in 2021, 1.7% in 2022, 5.3% in 2023, 10.4% in 2024, 6.2% in 2025 and 3.8% in 2026, the lowest since 2022. Source: Algosys." width="760" height="428" loading="lazy" style="width:100%;height:auto"></figure>

## 3. Why it matters

My rule from Blog #3 still holds: buy options where insurance is cheap, and use futures where it is dear. In October, equity puts were cheap. In Bitcoin today the reverse is true: investors are paying a bigger premium for puts over calls than they did during FTX, after a 62% fall.

- **Holders: hedge with a put spread, not a put.** Buying a put near $45,000 and selling one near $40,000 turns the skew to your advantage. The put you sell is priced at a higher implied volatility than the one you buy, which cuts the cost of the hedge. The strikes are illustrative.
- **New buyers: futures carry no premium.** With the basis near the cash rate, a futures long has no leverage premium to pay. The cost is margin: losses are settled daily.
- **Volatility sellers are paid to wait.** Anyone selling puts at these prices earns a large premium if Bitcoin simply holds its range, and carries the loss if it does not.
- **ETF investors are exposed on the day.** US markets are shut on 25 December, so spot ETFs cannot trade while the options settle [[12]](https://www.dipprofit.com/bitcoin-options-expiry-december-2026/).

The second-order effect is the futures curve itself. A basis below 4% says the leveraged buyers who paid 10% a year in 2024 have gone. Until it rises, I read rallies as short covering, not new money. Saturday's 7% bounce was put down to short liquidations [[1]](https://financefeeds.com/bitcoin-price-47255-saturday-7-percent-jump-in-extreme-fear-bull-51000-bear-43600/).

## 4. The other side

The best case against me is that expensive insurance is sometimes expensive for a reason. The Fed is still hiking [[3]](https://stockanalysis.com/news/fed-raises-rates-december-2026/), and spot ETFs still hold roughly $49bn of net inflows that can leave [[4]](https://news.bitcoin.com/bitcoin-etf/571-million-flows-bitcoin-etfs-after-7-8-billion-exodus/). If outflows return to November's pace, about $5.24bn between 17 November and 4 December [[2]](https://admiralmarkets.com/analytics/traders-blog/bitcoin-price-today-18-december-2026), a put spread stops paying at its lower strike while an outright put keeps going. BitGo also points to a risk no trading range can capture: advances in quantum computing that could threaten Bitcoin's cryptography [[9]](https://crypto.news/bitcoin-options-put-skew-quantum-risk-bitgo/).

Futures have their own risk. Implied volatility prices moves of about 3.5% a day [[6]](https://castlelabs.io/research/topics/predictions), so a leveraged long can be margin-called before any recovery arrives. And a low basis is not a buy signal: its median was 1.7% across 2022 [[8]](https://algosys.ai/academy/trading/bitcoin-futures-basis), a year in which Bitcoin kept falling.

## 5. What I'm watching

- **23 December, US PCE inflation.** October core PCE was 3.3% [[2]](https://admiralmarkets.com/analytics/traders-blog/bitcoin-price-today-18-december-2026). A hotter November print makes the two projected 2027 rises look too few and weakens the case for adding exposure.
- **25 December, 08:00 UTC, the Christmas options expiry.** Settlement uses a 30-minute average of the index [[11]](https://finance.biggo.com/news/1fd32649-6a79-4852-b2d3-57ef3819d4ef). Above $45,000, most of the crowded puts expire worthless and I would expect implied volatility to fall. A daily close below it opens the way back to the 2026 low near $40,800.
- **26 to 27 January 2027, the Fed meets** [[2]](https://admiralmarkets.com/analytics/traders-blog/bitcoin-price-today-18-december-2026). If the futures basis is back above 6% before then, leveraged buyers have returned and I would stop treating rallies as short covering.

## References

1. FinanceFeeds (19 Dec 2026). *Bitcoin Price $47,255: 7% Saturday Jump in Extreme Fear*. [financefeeds.com](https://financefeeds.com/bitcoin-price-47255-saturday-7-percent-jump-in-extreme-fear-bull-51000-bear-43600/)
2. Admiral Markets (18 Dec 2026). *Bitcoin Price 18 December 2026: Why BTC Is Stuck at $44,700 in Extreme Fear*. [admiralmarkets.com](https://admiralmarkets.com/analytics/traders-blog/bitcoin-price-today-18-december-2026)
3. Stock Analysis (9 Dec 2026). *Fed raises rates by 0.25% to 4 to 4.25%, projects two more hikes in 2027*. [stockanalysis.com](https://stockanalysis.com/news/fed-raises-rates-december-2026/)
4. Bitcoin.com News (14 Dec 2026). *$571 Million Flows Into Bitcoin ETFs After $7.8 Billion Exodus*. [news.bitcoin.com](https://news.bitcoin.com/bitcoin-etf/571-million-flows-bitcoin-etfs-after-7-8-billion-exodus/)
5. crypto.news (19 Dec 2026). *Crypto ETFs shed $842.6M as Bitcoin fund outflows wipe out weekly gains*. [crypto.news](https://crypto.news/crypto-etf-outflows-bitcoin-ethereum-december-18-2026)
6. Castle Labs (18 Dec 2026). *Prediction Markets, Options and Volatility*. [castlelabs.io](https://castlelabs.io/research/topics/predictions)
7. PrimeXBT, citing Bitget Wallet research (14 Dec 2026). *Bitcoin Options Traders Keep Paying for Put Protection Ahead of $9.8B Christmas Expiry*. [primexbt.com](https://primexbt.com/news/bitcoin-options-traders-keep-paying-for-put-protection-ahead-of-9-8b-christmas-e/)
8. Algosys (4 Dec 2026). *Bitcoin Futures Basis: Annualized Basis on 4 Exchanges and a History Check Since 2020*. [algosys.ai](https://algosys.ai/academy/trading/bitcoin-futures-basis)
9. crypto.news, citing BitGo research (18 Dec 2026). *Bitcoin crash protection premium surpasses FTX levels as quantum fears grow*. [crypto.news](https://crypto.news/bitcoin-options-put-skew-quantum-risk-bitgo/)
10. CryptoSlate (6 Dec 2026). *Bitcoin's $8.6 billion Christmas options expiry carries a downside premium*. [cryptoslate.com](https://cryptoslate.com/bitcoins-8-6-billion-christmas-options-expiry-carries-a-downside-premium/)
11. BigGo Finance (12 Dec 2026). *Bitcoin's $9.9 Billion Christmas Options Expiry Puts the Focus on $45,000, Not the $64,000 'Max Pain'*. [finance.biggo.com](https://finance.biggo.com/news/1fd32649-6a79-4852-b2d3-57ef3819d4ef)
12. Dipprofit (13 Dec 2026). *Bitcoin options expiry December 2026: what to watch*. [dipprofit.com](https://www.dipprofit.com/bitcoin-options-expiry-december-2026/)

*For education only, not investment advice.*
`
  },
     {
    slug: "apollo-ai-lending-risk-underpriced",
    title: "Lenders are charging almost nothing for extra AI risk, just as rates start to bite",
    date: "2026-11-16",
    section: "fixedincome",
    author: "george",
    tags: ["Private Credit", "AI", "Rates"],
    summary: "With interest rates rising again, the lenders funding the AI boom are being paid almost nothing extra for the risk, and Apollo's record quarter shows the strain is starting to show.",
    body: `
## 1. The story

Apollo originated a record $114bn of loans in the third quarter, taking the total over the past twelve months to $356bn [[1]](https://www.sec.gov/Archives/edgar/data/0001858681/000185868126000063/agmearningsrelease3q2026.htm).

On its preferred measure, adjusted net income, Apollo earned $1.3bn ($2.07 a share). This tracks recurring earnings from fees and from Athene, Apollo's insurance arm. It also leaves out unrealised mark-to-market moves. On that basis, it looks healthy.

The official accounts tell a different story. Apollo reported a GAAP net loss of $1.06bn, or -$1.78 a share [[1]](https://www.sec.gov/Archives/edgar/data/0001858681/000185868126000063/agmearningsrelease3q2026.htm). The main cause was a fall in the value of Athene's bond holdings as interest rates rose. Under mark-to-market accounting, assets are recorded at today's prices, so a fall in value counts as a loss even if nothing is sold. Investment results swung from a $3.0bn gain in the second quarter to a $3.4bn loss in the third.

## 2. The numbers

<figure class="chart"><img src="assets/data/blog-7/c01-apollo-withdrawals.png" alt="Bar chart of withdrawal requests at Apollo Debt Solutions as a share of outstanding shares: 11.2% in Q1 2026, 16.8% in Q2 and 14.7% in Q3, all well above the 5% quarterly cap. Source: Apollo Debt Solutions BDC SEC filings; Reuters." width="760" height="428" loading="lazy" style="width:100%;height:auto"></figure>

At its peak in the second quarter, investors asked to take out 16.8% of the money in Apollo's fund. By the third quarter that had fallen to 14.7% [[2]](https://www.sec.gov/Archives/edgar/data/1837532/000119312526119949/d94402d8k.htm) [[3]](https://www.dealstreetasia.com/stories/apollo-private-credit-fund-2-495897). But the fund only pays out 5% each quarter, so most people asking for their money back are still waiting for part of it. The good news for Apollo is that the queue is getting shorter. Most of the latest requests came from people who were already waiting, rather than new ones.

<figure class="chart"><img src="assets/data/blog-7/c02-ai-loan-spread.png" alt="Bar chart of the average spread over the base rate on private loans: 6.2 percentage points for AI-related loans against 6.1 for other private credit loans, a difference of 0.1 points. Source: Bank for International Settlements, January 2026." width="760" height="428" loading="lazy" style="width:100%;height:auto"></figure>

When a lender takes on more risk, it should charge more interest. The Bank for International Settlements, a body owned by the world's central banks, compared what lenders charge on AI-related loans with other private loans. AI loans paid just 0.1 points more [[4]](https://research.socialcapital.com/p/private-credit).

That is a very small extra reward. Many of these loans depend on just a few companies, and they are often backed by computer chips that can go out of date within a few years. The BIS suggested either lenders are not charging enough for the risk, or share investors are too optimistic about AI profits, or both.

## 3. Why it matters

The numbers tell one story. Apollo is lending more than ever, it is charging very little extra for AI risk, and both its insurance business and its investment fund are under strain. Interest rates link all three. Higher rates caused Apollo's accounting loss. They make it harder for AI projects to earn enough to repay what they borrow. And they mean savers can earn a decent return elsewhere, so a fund that won't let them leave becomes a harder sell.

Apollo is now one of the largest private credit lenders, meaning funds and insurers lend directly, rather than through traditional banks or the bond market.

Interest rates are not coming down soon, and that matters well beyond Apollo. The Federal Reserve raised rates in September, and another rise in December is widely expected. On 5 November the Bank of England followed, raising Bank Rate to 4%, its first rise in more than three years, by a vote of 8-1 [[6]](https://za.investing.com/news/economy-news/bank-of-england-raises-rates-for-first-time-since-2023-warns-more-likely-4555606).

More of the money for the AI build-out is now coming from private lenders such as Ares and Apollo. Ares estimates that about $1.3 trillion will be spent on data centres in 2027 alone [[5]](https://pitchbook.com/news/articles/private-credit-chases-opportunities-in-data-center-bonanza-despite-risks). This quietly shifts the risk of the AI boom. If projects struggle, the losses will land with lenders and their investors, not just tech shareholders.

The money behind these loans comes from annuities, pension funds and investment funds sold to individuals. Savers in Apollo's own fund are already waiting to get their money out and will have received only around three-quarters of what they asked for this year. If AI lending goes wrong, it reaches people's retirement savings.

## 4. The other side

Apollo's record quarter is not a sign of crisis, but it is a sign of risk being underpriced. Private credit funds borrow far less than banks did before 2008. Funds like Apollo's are limited by law to around $2 of debt for every $1 of their own money, whereas Lehman Brothers was borrowing roughly $30 before it collapsed. The concern is what lenders are accepting in return. Protections such as Broadcom's on the safest part of the loan justify part of that low price, but not all of it.

What happens next depends largely on interest rates. If rates stay high and AI profits disappoint, we expect the strain to show up in lending before it shows up in share prices. Lenders would charge more on new deals and the flow of money into AI would slow. If central banks stop raising rates early next year and AI companies keep growing their revenue, today's thin pricing will look justified. The AI boom has been judged on share prices. The next test may come from the lenders.

## 5. What we're watching

- **UK October inflation figures (18 November).** With more inflation in the pipeline, a high figure would make another rise more likely.
- **Ares and Blue Owl withdrawal results (coming weeks).** Showing whether savers are still attempting to leave private credit.
- **Federal Reserve meeting (8 to 9 December).** A further rise is widely expected and would add pressure on AI borrowers and Athene's bond holdings [[7]](https://www.federalreserve.gov/newsevents/2026-december.htm).

## References

1. Apollo Global Management (Nov 2026). *Q3 2026 earnings release*. [sec.gov](https://www.sec.gov/Archives/edgar/data/0001858681/000185868126000063/agmearningsrelease3q2026.htm)
2. Apollo Debt Solutions BDC (2026). *Q1 2026 shareholder letter*. [sec.gov](https://www.sec.gov/Archives/edgar/data/1837532/000119312526119949/d94402d8k.htm)
3. Reuters (22 Sep 2026). *Apollo private credit fund redemption requests ease in third quarter*. [dealstreetasia.com](https://www.dealstreetasia.com/stories/apollo-private-credit-fund-2-495897)
4. Social Capital research, citing Bank for International Settlements data. *Private credit*. [research.socialcapital.com](https://research.socialcapital.com/p/private-credit)
5. PitchBook. *Private credit chases opportunities in data center bonanza, despite risks*. [pitchbook.com](https://pitchbook.com/news/articles/private-credit-chases-opportunities-in-data-center-bonanza-despite-risks)
6. Reuters via Investing.com (5 Nov 2026). *Bank of England raises rates for first time since 2023, warns more likely*. [investing.com](https://za.investing.com/news/economy-news/bank-of-england-raises-rates-for-first-time-since-2023-warns-more-likely-4555606)
7. Federal Reserve. *December 2026 calendar*. [federalreserve.gov](https://www.federalreserve.gov/newsevents/2026-december.htm)
`
  },
{
    slug: "midterms-ai-regulation-risk-overpriced",
    title: "Markets are overpricing the AI regulation risk from the midterms",
    date: "2026-11-09",
    section: "equities",
    author: ["christian", "ben"],
    tags: ["AI", "Midterms", "US"],
    dataAsOf: "7 November 2026",
    summary: "The post-midterm sell-off in AI stocks prices in far tougher regulation than a divided Washington is likely to deliver before 2028, because of Trump's veto, his China strategy and a Democratic Congress focused on investigating his administration.",
    body: `
## 1. The story

US tech stocks tumbled after Democrats' wins in the midterm elections. By midday in New York the Nasdaq 100 was down 5.6% and the Philadelphia Semiconductor Index 10.5% [1]. By the close, the Nasdaq 100 had fallen 6.4%, its worst day since 2020, and the semiconductor index more than 12% [[2]](https://finance.yahoo.com/markets/stocks/articles/oversold-ai-chip-stocks-nasdaq-144740381.html).

Candidates who campaigned against data centres won important races in states including Texas, Ohio and Georgia. "With the blue wave, investors fear that peak [AI capital spending] is behind us," Charles-Henry Monchau, chief investment officer at SYZ Group, told the Financial Times. Retail traders, usually quick to buy dips, were "heavy sellers" of tech names on Thursday, according to Vanda Research [1]. The sell-off then spread, with the S&P 500 closing down 4.4% [[2]](https://finance.yahoo.com/markets/stocks/articles/oversold-ai-chip-stocks-nasdaq-144740381.html).

<figure class="chart"><img src="assets/data/blog-6/c01-ai-stocks-5-nov.png?v=2" alt="Bar chart of daily changes at about 6pm UTC on 5 November 2026: Sandisk down 20.1%, AMD down 15.7%, CoreWeave down 12.8%, Qualcomm down 11.3% and the Nasdaq 100 down 6.0%. Source: Financial Times." width="760" height="385" loading="lazy" style="width:100%;height:auto"></figure>

## 2. The numbers

The election did not start this sell-off; it accelerated one that was already under way. Before the vote, hedge funds were underweight the broader AI trade for the first time since early 2023, according to Morgan Stanley prime brokerage data [[3]](https://in.investing.com/news/stock-market-news/ai-sector-outlook-darkens-as-democrat-wins-threaten-900b-capex-cycle-93CH-5677959).

| Measure | Move | Context | Source |
| --- | --- | --- | --- |
| Philadelphia Semiconductor Index | -12%+ | Closing fall, roughly double the Nasdaq 100's 6.4% | [[2]](https://finance.yahoo.com/markets/stocks/articles/oversold-ai-chip-stocks-nasdaq-144740381.html) |
| Goldman Sachs broad AI basket | -15% in October | Already more than 24% below its peak before Wednesday's session | [[4]](https://finance.yahoo.com/technology/ai/articles/ai-data-center-stocks-drop-100424346.html) |
| 47 AI and chip stocks | -$5tn | Market value lost since 6 October | [[3]](https://in.investing.com/news/stock-market-news/ai-sector-outlook-darkens-as-democrat-wins-threaten-900b-capex-cycle-93CH-5677959) |
| Texas and Georgia | about one-third | Share of US AI data-centre spending and projects; both elected Democratic governors | [[5]](https://finance.yahoo.com/technology/ai/articles/ai-data-centre-stocks-fall-113933216.html) |

The move also partly reversed the next day: US stocks rose on Friday, led by a rebound in many of the same AI names caught up in the rout [[6]](https://www.morningstar.com/markets/global-tech-selloff-spreads-ai-stocks-show-signs-recovery).

## 3. Why it matters

The market is reading the result as a regulation shock to the AI capex cycle. We think that reading is too pessimistic, for three reasons. We are not alone: Barclays argues some of the selling may exceed what actual policy risks can explain [[7]](https://news.futunn.com/en/post/1003817935/the-blue-wave-has-severely-shaken-faith-in-the-technology), and UBS sees the pullback as a "positioning reset" rather than a lasting downturn in the AI investment cycle [[6]](https://www.morningstar.com/markets/global-tech-selloff-spreads-ai-stocks-show-signs-recovery).

- **Trump's veto.** Democrats lack a supermajority, and overriding a veto requires two-thirds of both houses of Congress, which has happened only twice since 2009 [[8]](https://ballotpedia.org/Daily_Brew_04-14-2023:_Survey_response_2) [[9]](https://www.indiatvnews.com/news/world/us-midterm-elections-2026-how-trump-can-use-his-veto-powers-to-block-the-democrats-legislative-agenda-2026-11-05-1058732). Trump has strong reasons to veto any regulation he deems too strong: he sees the AI boom as cementing America's economic position, and as a term-limited lame duck his concern is legacy, not re-election.
- **China.** AI strength gives Trump leverage in negotiations with China, the likely winner of any American AI downturn. Chinese stocks rallied after the midterms, with Hong Kong's Hang Seng up 3.7% [[10]](https://www.scmp.com/business/china-business/article/3373336/china-stocks-extend-rebound-state-support-us-midterm-results).
- **Congress's priorities.** Democrats campaigned on affordability and corruption, so investigations into Trump officials may dominate this session. Hakeem Jeffries, the likely next Speaker, has spoken of an "AI safety crisis" and called unenforceable voluntary industry agreements insufficient [[11]](https://www.yahoo.com/news/politics/articles/exclusive-jeffries-calls-ai-safety-002016141.html) [[12]](https://www.trendingtopics.eu/midterms-democrats-ai-data-centers-labs-setback/), and Democrats' majorities will let them hold hearings [[12]](https://www.trendingtopics.eu/midterms-democrats-ai-data-centers-labs-setback/). But there is little consensus on how far to go: most Democrats support regulation, very few support stronger restrictions.

The banks largely agree. JPMorgan sees no material change to 2027 capex forecasts, though tighter regulation could have some impact from 2028 [[13]](https://www.aol.com/articles/smart-people-saying-midterms-impact-155405000.html). State Street expects AI investment to stay robust in 2027 [[14]](https://www.foxbusiness.com/politics/new-political-landscape-facing-ai-after-democrats-midterm-gains). One view even argues capex cuts could lengthen the AI cycle by preventing overbuilding [[15]](https://seekingalpha.com/article/4962081-selling-ai-because-of-democrats-is-insane).

## 4. The other side

The strongest counter-argument is state-level action, which needs no congressional majority. Texas holds 27% of planned US data-centre power capacity, and Governor-elect Gina Hinojosa campaigned on pausing new data-centre approvals until new laws are in place [[16]](https://finance.yahoo.com/markets/stocks/articles/texas-blue-wave-could-threaten-153956098.html). UBS flagged that pauses in states like Texas could hurt the outlook for AI infrastructure and cloud companies [[14]](https://www.foxbusiness.com/politics/new-political-landscape-facing-ai-after-democrats-midterm-gains), estimating that around 30% of expected US data-centre capacity additions in 2028 could be at risk [[17]](https://za.investing.com/news/stock-market-news/nasdaq-100-eyes-18-trillion-loss-as-democratic-win-sparks-ai-delay-fears-4555558), and Bank of America's Michael Hartnett warned before the vote that Democrats winning the Senate and the Texas governorship could trigger a slump of more than 10% into year-end [[18]](https://www.cnbc.com/2026/11/04/ai-stocks-texas-governor-data-centers.html). Nor is the pressure confined to Texas: local ballot measures across ten states nearly all backed data-centre restrictions [[19]](https://cfr.org/articles/the-midterms-rattled-ai-stocks-heres-what-to-watch-in-the-broader-economy).

The sell-off may also reflect fundamentals rather than mispriced regulation: it was partly triggered by lacklustre results from chipmakers Qualcomm and Arm on Wednesday night [[20]](https://www.nbcnews.com/news/us-news/stocks-blue-wave-ai-construction-trump-arch-morning-rundown-rcna607801).

However, the Texas ban largely continues outgoing Governor Greg Abbott's own moratorium [[21]](https://rbnenergy.com/daily-posts/blog/texas-moratorium-data-center-grid-connections-disrupts-us-project-pipeline), and it would apply only to new projects, not those already operating or under construction [[22]](https://abc13.com/post/governor-elect-gina-hinojosa-vows-ban-future-data-centers-texas/20021143/). Democrats pushing a moratorium may also face pushback from the construction unions that backed their campaigns [[23]](https://www.technologyreview.com/2026/11/04/1148043/texas-was-the-new-epicenter-of-the-ai-data-center-buildout-that-might-be-kaput/).

## 5. What we're watching

- **Hakeem Jeffries's priorities.** If AI hearings and legislation lead his agenda ahead of investigations, our view weakens.
- **Texas data-centre legislation.** How far the new laws go will show whether state action can achieve what Congress cannot. Watch the January legislative session and any executive orders once Hinojosa takes office [[16]](https://finance.yahoo.com/markets/stocks/articles/texas-blue-wave-could-threaten-153956098.html).
- **Industry negotiation.** CoreWeave's CEO has already written to Hinojosa offering to cooperate; whether other firms follow will show how binding the moratorium becomes [[24]](https://finance.biggo.com/news/af45c1e9-6891-450f-9350-68f276126b1a).
- **Iran.** There is heavy Wall Street chatter that significant US action in Iran, similar to February 2026, was delayed until after the midterms. That would override the election's impact and trigger a major rebalancing, with energy and defence rising and tech and AI falling.

## References

1. Financial Times (Nov 2026). Nasdaq 100 and Philadelphia Semiconductor Index intraday moves; Charles-Henry Monchau (SYZ Group) quote; Vanda Research retail-flow data.
2. Yahoo Finance / Investing.com (Nov 2026). *Oversold AI and chip stocks after the Nasdaq's worst day since 2020*. [finance.yahoo.com](https://finance.yahoo.com/markets/stocks/articles/oversold-ai-chip-stocks-nasdaq-144740381.html)
3. Investing.com (Nov 2026). *AI sector outlook darkens as Democrat wins threaten $900bn capex cycle*. [investing.com](https://in.investing.com/news/stock-market-news/ai-sector-outlook-darkens-as-democrat-wins-threaten-900b-capex-cycle-93CH-5677959)
4. Yahoo Finance (Nov 2026). *AI data center stocks drop*. [finance.yahoo.com](https://finance.yahoo.com/technology/ai/articles/ai-data-center-stocks-drop-100424346.html)
5. Yahoo Finance (Nov 2026). *AI Data Centre Stocks Fall as Democratic Midterm Victory Raises Regulatory Concerns*. [finance.yahoo.com](https://finance.yahoo.com/technology/ai/articles/ai-data-centre-stocks-fall-113933216.html)
6. Morningstar (Nov 2026). *AI Stocks Bounce Back After Thursday's Selloff*. [morningstar.com](https://www.morningstar.com/markets/global-tech-selloff-spreads-ai-stocks-show-signs-recovery)
7. Futu News (Nov 2026), citing Barclays and Jefferies. *The "Blue Wave" has severely shaken faith in the technology sector*. [news.futunn.com](https://news.futunn.com/en/post/1003817935/the-blue-wave-has-severely-shaken-faith-in-the-technology)
8. Ballotpedia (Apr 2023). *Daily Brew: How many times has Congress overridden a presidential veto since 2008?* [ballotpedia.org](https://ballotpedia.org/Daily_Brew_04-14-2023:_Survey_response_2)
9. India TV News (5 Nov 2026). *How Trump can use his veto powers to block the Democrats' legislative agenda*. [indiatvnews.com](https://www.indiatvnews.com/news/world/us-midterm-elections-2026-how-trump-can-use-his-veto-powers-to-block-the-democrats-legislative-agenda-2026-11-05-1058732)
10. South China Morning Post (5 Nov 2026). *China stocks extend rebound on state support, US midterm results*. [scmp.com](https://www.scmp.com/business/china-business/article/3373336/china-stocks-extend-rebound-state-support-us-midterm-results)
11. USA Today via Yahoo News (Oct 2026). *Jeffries calls AI a "safety crisis," backs rigid guardrails*. [yahoo.com](https://www.yahoo.com/news/politics/articles/exclusive-jeffries-calls-ai-safety-002016141.html)
12. Trending Topics (Nov 2026). *A.I. Data Centers and Labs Face a Setback After Democrats' Win*. [trendingtopics.eu](https://www.trendingtopics.eu/midterms-democrats-ai-data-centers-labs-setback/)
13. AOL (Nov 2026). *What smart people are saying about the midterm's impact on data centers and the AI trade*. [aol.com](https://www.aol.com/articles/smart-people-saying-midterms-impact-155405000.html)
14. Fox Business (Nov 2026). *How Democrats' midterm gains could reshape the political landscape for AI*. [foxbusiness.com](https://www.foxbusiness.com/politics/new-political-landscape-facing-ai-after-democrats-midterm-gains)
15. Seeking Alpha (Nov 2026). *Selling AI because of Democrats is insane*. [seekingalpha.com](https://seekingalpha.com/article/4962081-selling-ai-because-of-democrats-is-insane)
16. Yahoo Finance (Nov 2026), citing Wells Fargo. *Texas Blue Wave Could Threaten 27% Of Planned U.S. Data Center Power*. [finance.yahoo.com](https://finance.yahoo.com/markets/stocks/articles/texas-blue-wave-could-threaten-153956098.html)
17. Reuters via Investing.com (5 Nov 2026). *Nasdaq 100 eyes $1.8 trillion loss as Democratic win sparks AI delay fears*. [investing.com](https://za.investing.com/news/stock-market-news/nasdaq-100-eyes-18-trillion-loss-as-democratic-win-sparks-ai-delay-fears-4555558)
18. CNBC (4 Nov 2026). [cnbc.com](https://www.cnbc.com/2026/11/04/ai-stocks-texas-governor-data-centers.html)
19. Council on Foreign Relations (Nov 2026). *The Midterms Rattled AI Stocks. Here's What to Watch in the Broader Economy*. [cfr.org](https://cfr.org/articles/the-midterms-rattled-ai-stocks-heres-what-to-watch-in-the-broader-economy)
20. NBC News (Nov 2026). *Stocks tumble as midterms fuel AI fears*. [nbcnews.com](https://www.nbcnews.com/news/us-news/stocks-blue-wave-ai-construction-trump-arch-morning-rundown-rcna607801)
21. RBN Energy (Nov 2026). *Texas Moratorium on Data Center Grid Connections Disrupts U.S. Project Pipeline*. [rbnenergy.com](https://rbnenergy.com/daily-posts/blog/texas-moratorium-data-center-grid-connections-disrupts-us-project-pipeline)
22. ABC13 Houston (Nov 2026). *Governor-elect Gina Hinojosa vows to pause future data centers until new regulations are in place*. [abc13.com](https://abc13.com/post/governor-elect-gina-hinojosa-vows-ban-future-data-centers-texas/20021143/)
23. MIT Technology Review (4 Nov 2026). *Texas was the new epicenter of the AI data center buildout. That might be kaput*. [technologyreview.com](https://www.technologyreview.com/2026/11/04/1148043/texas-was-the-new-epicenter-of-the-ai-data-center-buildout-that-might-be-kaput/)
24. BigGo Finance (Nov 2026). *CoreWeave CEO Writes to Texas Governor-Elect, Offers to Work With Her on Data Center Moratorium Pledge*. [finance.biggo.com](https://finance.biggo.com/news/af45c1e9-6891-450f-9350-68f276126b1a)
`
  },
     {
    slug: "uk-budget-energy-relief-debt-interest",
    title: "UK Budget: Relief today, room for growth tomorrow?",
    date: "2026-11-02",
    section: "macro",
    author: "zac",
    tags: ["Budget", "Gilts", "UK"],
    dataAsOf: "28 October 2026",
    summary: "The Budget eases this winter's energy bills, but a £67.5bn rise in forecast debt interest makes July's decision on the electricity VAT cut harder.",
    body: `
## 1. What's happened

The UK's Autumn Budget, delivered on 28 October, focused on easing the pressure on households facing high energy costs. Chancellor John Healey announced a £100 payment for households in England in council tax bands A to D, with payments starting in January 2027. He also extended the VAT cut on electricity until July 2027. The Treasury estimates that extending the cut will take around £50 off a typical household's annual electricity costs under the April price cap.

For households, the difference is how that support reaches them. The £100 goes directly into bank accounts, giving families some flexibility over which winter bills to cover. The VAT cut works through the electricity bill itself, so the saving depends on how much electricity a household uses. To help fund the payment, the Chancellor will temporarily double the tax surcharge on bank profits from 3% to 6% for 15 months from January.

Both measures offer some breathing room this winter. The harder decision comes when the VAT cut expires in July. If energy prices are still high, letting the cut lapse would put upward pressure on bills, while extending it again would mean giving up tax revenue for longer. That choice comes as the Treasury already expects to spend more on debt interest than it forecast in the spring.

## 2. The numbers

<figure class="chart"><img src="assets/data/blog-5/c01-debt-interest-revisions.png" alt="Bar chart of upward revisions to the OBR's UK debt interest forecast since March 2026: £15.4bn in 2026/27, £16.0bn in 2027/28, £12.0bn in 2028/29, £12.0bn in 2029/30 and £12.1bn in 2030/31, a total of £67.5bn." width="760" height="433" loading="lazy" style="width:100%;height:auto"></figure>

Over the five financial years from 2026/27 to 2030/31, the Office for Budget Responsibility expects the UK to spend £67.5 billion more on debt interest than it forecast in March. The largest revision is in 2027/28, when the forecast interest bill is £16 billion higher than previously expected.

The largest revision comes in 2027/28, when the OBR expects the government to spend £16 billion more on debt interest than it forecast in March. By 2030/31, the gap is still £12.1 billion. That matters because the pressure on the public finances is expected to outlast this winter's energy support. If electricity prices remain high when the VAT cut expires in July 2027, the Chancellor will have to weigh the cost to households of letting bills rise against the tax revenue the Treasury would forgo by extending the cut.

<figure class="chart"><img src="assets/data/blog-5/c02-gilt-yield.png" alt="Line chart of the daily UK 10-year gilt yield from 2 March to 28 October 2026, rising from about 4.37% to 5.31% on Budget day, with most of the rise coming before the Budget." width="760" height="433" loading="lazy" style="width:100%;height:auto"></figure>

One figure to watch is the yield on the UK's ten-year government bond, or gilt. It gives an indication of what investors charge the government to borrow for a decade. A rise in yields takes time to feed through to the public finances because existing fixed-rate gilts keep paying the same interest until they mature. The pressure builds as the Treasury issues new debt or replaces maturing bonds at higher rates.

The UK's 10-year gilt yield rose from 4.37% on 2 March to 5.31% on budget day. It was already at 5.30% on 27 October, so almost all of that rise had taken place before the announcement.

## 3. Why it matters

For households, the question is what happens next winter. The £100 payment will help eligible households cover some of this winter's costs, while the VAT cut keeps electricity bills lower until July 2027. Neither measure reduces the underlying cost of supplying electricity. If energy prices remain high when the cut expires, households could enter the following winter facing higher bills just as they start using more energy again.

For the Treasury, a higher interest bill makes that decision harder. More tax revenue going towards debt interest leaves less available for measures such as energy relief. If bills are still high in July, the Chancellor could extend the VAT cut for everyone or concentrate support on households least able to absorb the increase. The first option reaches more people, while the second can deliver more help per household for the same overall cost.

For markets, the timing of the rise in gilt yields matters. The UK's ten-year yield stood at 5.30% the day before the Budget and 5.31% on the day itself. The Chancellor was already facing higher borrowing costs when he announced the measures. If yields stay elevated, the effect will build gradually as older, cheaper debt matures and the government replaces it at higher rates. That is why the path of yields over the coming months matters more for the Treasury's interest bill than the small move on Budget day.

## 4. Our assessment

In our view, the Budget strikes a reasonable balance for this winter. The £100 payment gives eligible households flexibility over which bills to cover, while the VAT cut keeps electricity bills lower for a wider group. The weakness is that neither measure accounts fully for a household's ability to pay. Two families on similar incomes can fall on opposite sides of the council tax band cut-off, while the largest cash savings from the VAT cut go to those who use the most electricity.

That distinction matters when the VAT cut comes up for review in July. If energy prices have eased enough to offset the return of VAT, we think the Chancellor should let the cut expire as planned. If bills remain high, we would favour directing further support towards households on low incomes or with unavoidable heating costs. With the Treasury already facing a higher debt interest bill than it forecast in March, that approach would concentrate the available money where it is likely to make the greatest difference for those struggling.

## 5. What to keep an eye on

- **5 November 2026: Bank of England rate decision.** Watch how the 10-year gilt yield responds to the Bank's inflation forecast. Even if Bank Rate stays unchanged, investors may revise their expectations for future interest rates.
- **18 November 2026: October inflation figures.** The electricity and gas figures will show how much energy contributed to inflation when the Chancellor announced the Budget.
- **By 25 November 2026: Winter energy price cap.** Ofgem will announce the rates households on capped tariffs will pay from January to March, giving a clearer sense of how far the £100 payment will go for eligible households this winter.
- **May 2027: Summer energy price cap.** Ofgem's July to September rates will show whether energy prices have eased enough to cushion the scheduled expiry of the electricity VAT cut in July. That will help shape the case for further support.

## 6. Sources

- [HM Treasury, Budget 2026](https://www.gov.uk/government/publications/budget-2026-document) (as of 28/10/26)
- [Office for Budget Responsibility, Economic and fiscal outlook, October 2026](https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/) (as of 28/10/26)
- [Bank of England, daily 10-year nominal gilt par yield (IUDMNPY)](https://www.bankofengland.co.uk)
- [Office for National Statistics](https://www.ons.gov.uk)
- [Ofgem](https://www.ofgem.gov.uk)
`
  },
     {
    slug: "ai-borrowing-boom-bond-yields",
    title: "AI's borrowing boom: is it pushing up bond yields?",
    date: "2026-10-26",
    publishAt: "2026-10-26T08:00",
    section: "fixedincome",
    author: "jimmy",
    tags: ["Bonds", "AI", "US"],
    dataAsOf: "23 October 2026",
    summary: "Big Tech has switched from funding AI out of cash to borrowing in the bond market. This note looks at whether that extra supply is pushing up yields, and what would prove it.",
    body: `
## 1. The story

The pace of investment in AI is unprecedented. AI-related companies' use of credit markets has accelerated and is set to increase further as financing needs increase [[1]](https://nai500.com/blog/2026/09/ai-hyperscalers-turn-to-debt-as-bond-spreads-widen/), while governments may also need to borrow to support the infrastructure behind it, such as electricity networks. At the same time, Global Sovereign Bond Market issuance is at a historically high level in dollar terms [2]. Together, rising corporate financing needs and elevated government borrowing raise an important question for financial markets: as the supply of bonds increases, will investor demand keep pace, or will borrowers be forced to offer higher yields to attract capital?

<figure class="chart"><img src="assets/data/blog-4/c01-global-bond-issuance.svg" alt="Stacked bars of global OECD sovereign, EMDE sovereign and corporate bond issuance from 2007 to 2026, reaching about 29 trillion dollars in 2026, with issuance as a share of GDP at 23.3 per cent, below the 2020 peak of 27.5 per cent." width="760" height="510" loading="lazy" style="width:100%;height:auto"></figure>

## 2. The numbers

Four figures show the scale of AI investment and the borrowing needed for it:

| Measure | Latest | Context | Source |
| --- | --- | --- | --- |
| AI hyperscaler bond issuance | $420bn (2027 forecast) | Gross issuance projected to rise 60% from 2026 estimates | Goldman Sachs via Reuters [[1]](https://nai500.com/blog/2026/09/ai-hyperscalers-turn-to-debt-as-bond-spreads-widen/) |
| Hyperscaler bond issuance, 2026 to date | ~$220bn (to 10 Aug 2026) | Already roughly double the 2025 total | BNP Paribas via Reuters [[4]](https://mlq.ai/news/hyperscaler-bond-issuance-reaches-about-220-billion-as-ai-financing-costs-rise/) |
| US corporate bond issuance | $2.46tn (2026 forecast) | Net issuance forecast to rise 30% year on year, led by AI | Barclays via Reuters [[3]](https://www.itiger.com/hant/news/2603931398) |
| AI-related bond spreads | 115bps vs 78bps (Sep 2026) | AI issuers compared with the wider investment-grade market | Reuters, Goldman Sachs, ICE BofA [[1]](https://nai500.com/blog/2026/09/ai-hyperscalers-turn-to-debt-as-bond-spreads-widen/) |

- Major technology companies have massively increased the scale of their AI capital expenditure. The five largest hyperscalers are expected to spend about $750bn in 2026 [[4]](https://mlq.ai/news/hyperscaler-bond-issuance-reaches-about-220-billion-as-ai-financing-costs-rise/), and Goldman Sachs expects spending to potentially top $1tn in 2027 [[5]](https://cryptobriefing.com/hyperscalers-borrow-billions-ai-debt-concerns/).
- Capital expenditure has needed financing, and these companies have increased their bond issuance to all-time highs, from an average of $28bn a year in 2020–24 to $121bn in 2025 [[3]](https://www.itiger.com/hant/news/2603931398).
- Investors demand more compensation to hold AI-related corporate debt than the broader investment-grade market (115bps to 78bps), partly to compensate for the growing supply of debt, as well as for longer maturities and a wider range of credit ratings, from Microsoft (AAA) to Oracle (BBB) [[4]](https://mlq.ai/news/hyperscaler-bond-issuance-reaches-about-220-billion-as-ai-financing-costs-rise/).
- Demand for this debt is thinning: order books on hyperscaler bond deals fell from about 5x the amount offered in February to about 2x in July 2026 [[1]](https://nai500.com/blog/2026/09/ai-hyperscalers-turn-to-debt-as-bond-spreads-widen/).

<figure class="chart"><img src="assets/data/blog-4/c02-bigtech-ai-debt.svg" alt="Horizontal bars of 2026 bond issuance to 7 July: Amazon 92 billion dollars, Alphabet 77 billion including up to 25 billion pending, Meta 25 billion and Oracle 25 billion." width="760" height="410" loading="lazy" style="width:100%;height:auto"></figure>

- Demand for US government debt has held up so far: the 10-year Treasury auction on 7 October 2026 had a bid-to-cover ratio of 2.77x [[6]](https://yourbestsavings.com/treasury-yields/), above the 2.4–2.5x range it averaged from 2017 to 2024 [7].
- Yields have still risen. The 10-year yield closed at 5.31% on 5 October, the highest close since the FRED series began in 2003 [[8]](https://www.leadlagreport.com/the-10-year-hit-5-31-the-bond-market-says-it-is-not-inflation/), which suggests investors are demanding higher returns to absorb the extra supply.
- Factors influencing yields also include government borrowing, inflation expectations, and central bank policy.

## 3. Why it matters

The AI boom requires substantial capital expenditure, and companies will issue corporate bonds, whilst governments may issue debt to finance the supporting infrastructure needed, such as electricity networks. The increased supply of bonds, through bond issuance, would put downward pressure on prices and upward pressure on yields, as borrowers, including governments, will be forced to pay higher premiums for investors to purchase their bonds if supply increases at a faster rate than demand.

A BIS study finds that the adoption of AI leads to a permanent increase in productivity that differs across sectors, and that AI will significantly raise output, consumption and investment in the short and long run [[9]](https://www.bis.org/publ/work1179.htm). The effect on inflation depends crucially on whether households and firms correctly anticipate the impact of AI. If they underestimate the higher future productivity, there will be initial disinflation, although over time general equilibrium forces lead to moderate inflation. In contrast, if households and firms correctly anticipate the higher future productivity, inflation rises immediately [[9]](https://www.bis.org/publ/work1179.htm).

Higher long-term yields could increase mortgage rates, corporate borrowing costs and government debt-servicing expenses. This may make future investment more expensive, including investment in AI itself.

## 4. The other side

Higher AI investment does not necessarily mean weaker demand for government bonds. In 2025, debt financed only around a third of the five largest hyperscalers' capital expenditure, so most AI spending has been funded internally [[10]](https://www.advisorperspectives.com/commentaries/2026/08/13/ai-infrastructure-spending-free-cash-flow-levels), although capex is now on track to overtake their operating cash flow around Q3 2026 [[11]](https://epoch.ai/data-insights/hyperscaler-capex-vs-cash-flow). Meanwhile, safe-asset demand remains strong: foreign investors made net purchases of $300.7bn of long-term US securities in August 2026 [[12]](https://home.treasury.gov/news/press-releases/sb0662). AI-driven productivity could also boost output and tax revenues; Goldman Sachs estimates generative AI could lift US labour productivity growth by around 1.5 percentage points a year over a decade of widespread adoption [[13]](https://www.goldmansachs.com/insights/articles/ai-may-start-to-boost-us-gdp-in-2027). Bond yields also respond to monetary policy, inflation, deficits and global capital flows, not AI alone. The key question is whether AI financing pressures are large enough to move yields once these forces are accounted for.

## 5. What I'm watching

Three indicators could confirm or weaken the thesis. First, AI capital expenditure and debt issuance: quarterly earnings from major technology firms will show whether new infrastructure is increasingly debt-financed. Second, US Treasury yields and inflation expectations: movements in the 10-year nominal yield (5.00% on 23 October [[14]](https://www.forbes.com/advisor/investing/treasury-rates/)), real yields (2.84%) and market-based inflation compensation (2.35%) [[15]](https://spotthemoney.com/rates/tips/) reveal whether investors are demanding higher returns. Third, productivity and CPI data will show whether efficiency gains are starting to offset investment-driven cost pressures. I would be persuaded that AI is materially affecting bond markets if rising AI-related bond issuance coincided with higher real yields, while inflation expectations and monetary policy stayed broadly stable. That combination would point to AI financing demand, rather than wider economic changes, as the driver.

## References

1. NAI500 (Sep 2026), citing Reuters, Goldman Sachs, ICE BofA and Apollo. *AI hyperscalers turn to debt as bond spreads widen*. [nai500.com](https://nai500.com/blog/2026/09/ai-hyperscalers-turn-to-debt-as-bond-spreads-widen/)
2. OECD (2026). *Global Debt Report 2026*.
3. Reuters (15 Jan 2026), via Tiger Brokers. *AI hyperscalers will drive higher US corporate bond supply in 2026, analysts say*. [itiger.com](https://www.itiger.com/hant/news/2603931398)
4. MLQ.ai (Aug 2026), citing Reuters, BNP Paribas and S&P Global Ratings. *Hyperscaler bond issuance reaches about $220 billion as AI financing costs rise*. [mlq.ai](https://mlq.ai/news/hyperscaler-bond-issuance-reaches-about-220-billion-as-ai-financing-costs-rise/)
5. Crypto Briefing (Oct 2026), citing Goldman Sachs. *Big Tech is borrowing hundreds of billions for AI*. [cryptobriefing.com](https://cryptobriefing.com/hyperscalers-borrow-billions-ai-debt-concerns/)
6. YourBestSavings (Oct 2026). *Treasury yields today*, including auction results. [yourbestsavings.com](https://yourbestsavings.com/treasury-yields/)
7. Hutchins Center on Fiscal & Monetary Policy at Brookings, using Bureau of the Public Debt data. *Bid-to-cover for 10-year Treasury*.
8. Lead-Lag Report (21 Oct 2026). *The 10-year hit 5.31%. The bond market says it is not inflation*. [leadlagreport.com](https://www.leadlagreport.com/the-10-year-hit-5-31-the-bond-market-says-it-is-not-inflation/)
9. Aldasoro, I., Doerr, S., Gambacorta, L. and Rees, D. (2024). *The impact of artificial intelligence on output and inflation*. BIS Working Paper No. 1179. [bis.org](https://www.bis.org/publ/work1179.htm)
10. Advisor Perspectives (Aug 2026). *AI infrastructure spending and free cash flow levels*. [advisorperspectives.com](https://www.advisorperspectives.com/commentaries/2026/08/13/ai-infrastructure-spending-free-cash-flow-levels)
11. Epoch AI (16 Jun 2026). *Hyperscaler capex is on trend to outpace their cash inflows by the end of 2026*. [epoch.ai](https://epoch.ai/data-insights/hyperscaler-capex-vs-cash-flow)
12. US Treasury (16 Oct 2026). *Treasury International Capital data for August*. [home.treasury.gov](https://home.treasury.gov/news/press-releases/sb0662)
13. Goldman Sachs Research. *AI may start to boost US GDP in 2027*. [goldmansachs.com](https://www.goldmansachs.com/insights/articles/ai-may-start-to-boost-us-gdp-in-2027)
14. Forbes Advisor (23 Oct 2026). *Treasury rates today*. [forbes.com](https://www.forbes.com/advisor/investing/treasury-rates/)
15. Spot the Money (14 Oct 2026), using the US Treasury daily real yield curve. *TIPS real yields today*. [spotthemoney.com](https://spotthemoney.com/rates/tips/)
`
  },
  {
    slug: "insure-stocks-hedge-bonds",
    title: "Blog #3: Insure your stocks with options. Hedge your bonds with futures.",
    date: "2026-10-19",
    publishAt: "2026-10-19T08:00",
    section: "derivatives",
    author: "theo",
    tags: ["Options", "Futures", "Volatility", "Equities", "Bonds", "FX", "UK rates", "Property"],
    dataAsOf: "15 October 2026",
    summary: "With five market-moving events in 16 days, insurance on stocks is cheaper than usual while insurance on bonds and sterling carries a premium, so I would buy options on equities and use futures and forwards everywhere else.",
    body: `
**In one sentence:** with five market-moving events in 16 days, insurance on stocks is cheaper than usual while insurance on bonds and sterling carries a premium, so I would buy options on equities and use futures and forwards everywhere else.

## The basics

Futures, forwards and options all do one job: they fix a price today for something that happens later.

- A **future** is an exchange-traded agreement to buy or sell at a set price on a set date. You post margin, a fraction of the contract's value, instead of paying in full.
- A **forward** is the same agreement struck privately, usually with a bank. It is the standard tool for hedging currency.
- An **option** is the right, but not the obligation, to buy (a call) or sell (a put) at a set price. The buyer pays a premium up front, and that premium is the most they can lose.

| | Shares | Futures | Options (bought) |
| --- | --- | --- | --- |
| Cash up front | The full price | Margin only | The premium |
| Profit from a fall | Only by shorting | Yes, sell the future | Yes, buy a put |
| Worst case | Lose what you paid | Losses can exceed margin | Lose the premium |
| Hedge without selling | No | Yes | Yes |
| Direct exposure to rates, FX or volatility | No | Yes | Yes |

The real edge over shares is that derivatives separate risk from ownership. You can keep a portfolio you believe in, switch off the risk you do not want for the next three weeks, then switch it back on.

<figure class="chart" data-chart-json="assets/data/blog-3/c01-three-ways.json"></figure>

## 1. The story

Inflation ran hot this week. US consumer prices beat forecasts on 14 October, and a day later September producer prices rose 1.3% in a single month against a 0.5% consensus. Futures now price a December Fed hike at 92%, on top of September's rise to 3.75% to 4.00%.

Bonds have done the adjusting. The US 10-year yield touched 5.34% on 1 October, the highest since 2002. The UK 10-year has reached 5.44%, the highest since 2007, and the 30-year gilt is above 6%. Average five-year mortgage fixes are near 6% while Bank Rate sits at 3.75%. Sterling fell to 1.3137 on 14 October, an 11-month low.

<figure class="chart" data-chart-json="assets/data/blog-3/c07-yields.json"></figure>

Stocks have barely noticed: the S&P 500 closed at 7,744 on Thursday and the VIX at 16.45. Investors are still reaching for derivatives, with US options volume running 21% ahead of last year's record pace. Five scheduled events now land in 16 days: UK CPI (21 Oct), the Budget and the Fed (28 Oct), the midterms (3 Nov), the Bank of England (5 Nov) and US payrolls (6 Nov).

<figure class="chart" data-chart-json="assets/data/blog-3/c12-options-volume.json"></figure>

<figure class="chart" data-chart-json="assets/data/blog-3/c13-timeline.json"></figure>

## 2. The numbers

Implied volatility is the price of insurance in the options market, and right now it is out of line across asset classes.

| Asset class | Gauge | Latest | Versus normal |
| --- | --- | --- | --- |
| Equities | VIX, S&P 500 implied vol | 16.45 (15 Oct) | 15% below its long-run average of 19.4 |
| Bonds | MOVE, US Treasury implied vol | 99 (14 Oct) | 78% above its January low of 55.8 |
| Sterling | GBP/USD one-month implied vol | 5.96% (28 Sep) | 0.77 points above realised, with expiry over the Budget |
| UK rates | Bank Rate implied by SONIA | About 4.5% by April 2027 (12 Oct) | Three hikes priced; economists expect two |

<figure class="chart" data-chart-json="assets/data/blog-3/c02-vix-move.json"></figure>

Three details sharpen the picture.

- **The election is priced as a one-day event.** SPX options price a 1.00% move for the session after the vote, against 0.68% for an ordinary day. Yet the October VIX future, whose window spans 3 November, settled 0.50 points below November on 15 October. In late August the same two contracts traded at 19 and 19.7.
- **Sterling bears are crowded.** Of GBP/USD options expiring around Budget week, 67% bet on a weaker pound, against 55% across all trades (late September data).
- **The rates market is ahead of the Bank.** BoE chief economist Huw Pill said this week he is sceptical of the four hikes in a year that markets imply.

<figure class="chart" data-chart-json="assets/data/blog-3/c06-election-day.json"></figure>

<figure class="chart" data-chart-json="assets/data/blog-3/c04-vix-curve.json"></figure>

<figure class="chart" data-chart-json="assets/data/blog-3/c05-oct-minus-nov.json"></figure>

<figure class="chart" data-chart-json="assets/data/blog-3/c03-sterling-premium.json"></figure>

<figure class="chart" data-chart-json="assets/data/blog-3/c11-positioning.json"></figure>

<figure class="chart" data-chart-json="assets/data/blog-3/c08-bank-rate.json"></figure>

## 3. Why it matters

My rule for this autumn: buy options where insurance is cheap, and use futures and forwards where it is dear. Futures and forwards carry no premium, so their cost does not rise when fear does.

<figure class="chart" data-chart-json="assets/data/blog-3/c14-cheap-dear.json"></figure>

- **Equities: buy the put spread.** Buy an S&P 500 or FTSE 100 put about 5% below the market, sell one about 10% below, and choose an expiry after 6 November. One trade covers all five events while US equity vol sits 15% below average. For a single concentrated holding, a collar (selling an upside call to fund a put) builds the same floor at close to zero cost. To cut market exposure without selling a share, sell index futures against part of the book.
- **Bonds: sell futures, not options.** At a MOVE of 99, gilt and Treasury options are expensive. Selling Long Gilt futures into the Budget cuts duration at no premium, and the position closes in one trade the day after.
- **Sterling: use a forward and lean against the crowd.** If the Budget is credible, a crowded short in sterling unwinds fast, and a rebounding pound is exactly what hurts a UK investor in US stocks. A forward locks today's rate without paying the Budget premium built into options.
- **Property: the hedge is already in the price.** Fixed mortgages price off swaps, and the swap curve assumes three hikes by April against economists' two. Fixing now locks those hikes in, and a rate cap, an option on rates, costs more while rate volatility is high. My view is the opposite trade: buying SONIA futures pays if the Bank delivers fewer hikes than priced, the move that would pull mortgage rates back down.

<figure class="chart" data-chart-json="assets/data/blog-3/c09-mortgages.json"></figure>

<figure class="chart" data-chart-json="assets/data/blog-3/c10-sterling.json"></figure>

The bond and sterling hedges cover opposite Budget outcomes, and that is the point. I do not need to call the Budget, only to survive it. Spread across all four asset classes, these positions switch off this month's risks without selling a single holding.

## 4. The other side

The best case against me is that known events rarely deliver. Volatility tends to be bought before scheduled events and sold the morning after, so a put spread can lose value through a quiet election night. The VIX curve has sat in contango for more than 120 sessions, a regime that pays volatility sellers, not buyers.

Futures hedges have their own cost: they give up upside, and margin is called daily. And if the Bank really does hike four times, buying SONIA futures is simply the wrong side.

## 5. What I'm watching

- **21 October, UK CPI.** A hot print makes three hikes look cheap and weakens my SONIA view; a soft one strengthens it.
- **28 October, the Budget and the Fed.** Chancellor John Healey's first Budget lands hours before the Fed decision. This is the day the bond and sterling hedges are built for.
- **3 to 6 November, midterms, Bank of England, payrolls.** If the VIX is still below 18 going into election day, the put spread stays on through payrolls. If it spikes above 25 first, I take profit rather than wait for expiry.

## Sources

- [FXStreet: US PPI and Fed hike odds, 15 Oct](https://www.fxstreet.com/news/british-pound-surges-as-hot-us-ppi-fails-to-revive-fed-hike-bets-202610151546)
- [FXStreet: BoE poll and UK CPI date, 15 Oct](https://www.fxstreet.com/news/pound-climbs-on-a-weaker-dollar-and-a-uk-growth-surprise-202610152225)
- [Vantage Markets: US CPI and sterling's 11-month low, 15 Oct](https://www.vantagemarkets.com/market-analysis/why-pound-recovered-dollar-cpi-spike-faded-gbpusd-october-15-2026/)
- [Trading Economics: Fed September hike](https://tradingeconomics.com/united-states/interest-rate)
- [Amundi: US 10-year at 5.34%](https://research-center.amundi.com/article/markets-weigh-rising-yields-and-ai-exuberance)
- [TradingNews: gilt yields at 5.44%, 30-year above 6%](https://www.tradingnews.com/news/sterling-holds-132229-as-boe-rate-supprt-offsets-19-year-high-gilt-yields)
- [HomeOwners Alliance: UK mortgage rates, Oct 2026](https://hoa.org.uk/advice/guides-for-homeowners/for-owners/mortgage-rate-forecast/)
- [Investrade: market review, 15 Oct](https://investrade.com/market-review-october-15-2026/)
- [OCC: September 2026 volume report](https://www.theocc.com/newsroom/views/2026/10-02-september-2026-monthly-volume-report)
- [AD HOC NEWS: VIX close, 15 Oct](https://www.ad-hoc-news.de/boerse/news/marktberichte/vix-closes-2-5-percent-lower-after-hot-ppi-data/70333685)
- [BigGo Finance: VIX long-run average](https://finance.biggo.com/news/d9ce71ef-c8d5-4b39-bc42-57017bc17ab4)
- [CNBC: MOVE index](https://www.cnbc.com/quotes/.MOVE)
- [GuruFocus: GBP/USD options ahead of the Budget, 28 Sep](https://www.gurufocus.com/news/9099356/gbpusd-options-pricing-reflects-risk-ahead-of-uk-budget-announcement)
- [Mortgage One: SONIA-implied Bank Rate path](https://www.mortgageonefinance.co.uk/interest-rate-projection)
- [Success Knocks: economists' Bank Rate forecasts](https://successknocks.com/uk-mortgage-rate-forecasts-2026-2027/)
- [Tradingpedia: Huw Pill on four hikes, 15 Oct](https://www.tradingpedia.com/2026/10/15/sterling-holds-firm-as-markets-weigh-uk-data-fed-path/)
- [SquawkFlow: election pricing and VIX futures gap](https://squawkflow.com/elections/2026)
- [Bloomberg: VIX curve in late August](https://www.bloomberg.com/news/articles/2026-08-25/vix-curve-bump-shows-stock-market-anxiety-growing-by-midterms)
- [thetrading.tools: VIX term structure](https://www.thetrading.tools/manuals/vix-term-structure)
- [Cambridge Network: Budget date](https://www.cambridgenetwork.co.uk/news/healey-sets-pre-halloween-autumn-budget)

*For education only, not investment advice.*
`
  },
  {
    slug: "midterms-oil-brent-100",
    title: "The midterms, not the oil market, will end Brent's run above $100",
    date: "2026-10-14",
    section: "commodities",
    author: "christian",
    contributors: ["theo"],
    tags: ["Oil", "Brent", "Iran", "Futures", "Options"],
    ogImage: "assets/og/midterms-oil-brent-100.png",
    summary: "With Gulf exports at half their pre-war level and global stocks draining, supply alone won't pull Brent back below $100, but pressure on Washington before the 3 November midterms makes a deal, and a sharp fall in oil, increasingly likely.",
    body: `
## 1. The story

Since the US and Israel struck Iran at the end of February, shipping through the Strait of Hormuz, which carried around a fifth of the world's oil before the war, has been heavily disrupted. Brent crude rose more than 60% in March alone, its biggest monthly gain on record, and closed the month at $118.35, almost double its December 2025 low of $58.92.

A two-week ceasefire announced on 7 April briefly knocked Brent below $95, but talks stalled and a US naval blockade of Iranian ports resumed on 14 July. On 10 October, US forces disabled the Panama-flagged cargo ship *Ocean Molica* in the Gulf of Oman as it tried to run that blockade. That came two days after President Trump pledged not to attack Iran before the 3 November midterms. Brent now trades just above $100.

<figure class="chart" data-chart="brent-price-2025-2026"></figure>

## 2. The numbers

Four figures explain why prices have stuck above $100.

| Measure | Latest | Context |
|---|---|---|
| Gulf oil exports | ~13 mb/d (Aug) | Nearly half the pre-war level |
| Oil flows through Hormuz | 7.6 mb/d (Aug) | Around 20 mb/d before the war |
| Change in global oil stocks | −3.1 mb/d (Aug) | Stocks at their lowest since 2023 |
| Brent: front month vs 2030 | ~$100 vs ~$70 | Steep backwardation |

**Gulf exports.** In past conflicts, such as the start of the Iran-Iraq War in 1980, other producers filled the gap and prices barely moved. This time the missing barrels are too large to replace: Hormuz flows are barely a third of their pre-war level, and bypass pipelines carried only a further 5.5 mb/d in August. The IEA expects world supply to fall 5.7 mb/d this year, about 6%, and no longer expects Gulf output to fully recover until 2027.

**Stocks.** Inventories have been the market's shock absorber. A draw of 3.1 mb/d cannot run for long, and every month it continues leaves less cushion for the next disruption.

**The curve.** Futures traders think the shock is temporary. On the day after the April ceasefire, front-month Brent fell 13.3%, its biggest one-day percentage fall in six years, while the six-month contract fell only 2.3%. The back of the curve had already priced in a return to normal.

<figure class="chart" data-chart="hormuz-flows"></figure>

<figure class="chart" data-chart="ceasefire-day-moves"></figure>

## 3. Why it matters

The mechanism is simple: the oil exists, but it can't reach the market. When supply is physically missing, inventories drain first, then price has to rise until enough demand disappears. That is already happening. The IEA expects global oil demand to fall by 2.5 mb/d this year, the kind of drop normally seen only in recessions.

The winners are producers outside the Gulf. The US, Canada, Brazil, Argentina and Guyana are expected to add 1.4 mb/d of supply this year, all of it sold at wartime prices. The losers are fuel-intensive businesses and importers. Refined product exports from the Gulf are down almost 60%, so diesel and jet fuel have risen faster than crude, hitting airlines, hauliers and energy-importing economies in Europe and Asia.

The second-order effect is inflation. Higher energy costs lift headline inflation, which erodes the real value of the fixed coupons bonds pay, so investors demand higher yields. That is how a blockade in the Gulf of Oman ends up in UK mortgage rates.

Because the barrier is political, only a political deal removes it. Around 60% of Americans disapprove of Trump's handling of Iran, and fuel prices are a big part of that. I would look to short oil shortly before the midterms, positioning for that pressure to turn into a deal.

## 4. The other side

The strongest counter-argument is that a deal won't fix supply quickly. Saudi facilities have been damaged, shipping insurers will stay cautious, and depleted inventories will need restocking, which adds demand just as barrels return. The IEA already assumes Gulf output only fully recovers in 2027, so the front of the curve could stay elevated even after a ceasefire.

A deal may also not come. Iran's President Pezeshkian called talks with the US "meaningless" on 5 October, and Axios has reported that full-scale strikes could resume after the vote. My answer: in April, Brent fell 13% on the announcement alone, before a single extra barrel moved.

## 5. What I'm watching

- **3 November: US midterms.** Trump's no-strike pledge runs until polling day. A deal announced either side of the vote is the catalyst for this view; resumed strikes would break it.
- **$94.75 on Brent.** That is where the front month settled after the April ceasefire. A close below it would show the market pricing a durable deal. A move back above $110, the pre-ceasefire level, would signal escalation.
- **The IEA's November Oil Market Report (mid-November).** Hormuz flows were 7.6 mb/d in August. A clear rise would confirm supply is returning; another large stock draw would weaken the case for lower prices.

:::desk
## Desk comment: Options & Futures

*Theo Elwell, Options & Futures desk*

I share Christian's read on the politics. Where I'd push back is the instrument: on a curve this steep, a straight short in futures is the wrong way to own the view.

First, the roll works against you. In backwardation, each contract tends to drift up towards spot as it nears expiry; in August, each front month was priced around $1.50 to $2 below the one before it. If nothing happens, a short gives up roughly that much a month simply by waiting. Second, gap risk: April showed oil can move 13% overnight, straight through any stop-loss.

As a team, our core position would be a Brent put spread: buy a put near the current price and sell a lower strike, say around $85, to cheapen it while implied volatility is elevated. The premium is the most we can lose. Options on the January Brent contract expire in late November, giving a deal a few weeks after the vote to land.

Alongside that, a smaller calendar spread, short a near-dated contract and long a later one, which pays if a deal flattens the curve as it did in April. We'd avoid naked short futures into the vote, and size everything so the worst case is a loss we planned for.
:::

---

*Prices as at 14 October 2026. Sources: IEA Oil Market Report (September 2026); US Energy Information Administration; ICE Futures Europe; US Central Command; Reuters/Ipsos; AP; Axios. Views are the authors' own and do not constitute investment advice.*
`
  },
  {
    slug: "why-a-weekly-markets-note",
    title: "Why we're writing a weekly markets note",
    date: "2026-10-12",
    section: "editorial",
    author: "both",
    tags: ["About this blog"],
    summary: "What this blog is for, how each note is structured, and what to expect each week.",
    body: `
Markets generate more commentary than anyone can read. Most of it is either too fast to be useful or too long to finish. This blog is our attempt at something in between: one story a week, explained properly, in a few minutes of reading.

Writing regularly also forces discipline. It is easy to hold a vague opinion about a market move. It is much harder to write it down, back it with numbers, and come back a week later to see whether it held up.

## How each note is structured

Every note follows the same shape, so it is quick to read and easy to compare week to week:

- **The story.** What happened, in plain terms.
- **The numbers.** The data that matters, and the context that makes it meaningful.
- **Why it matters.** Who is affected, and what the move tells us about the wider market.
- **What we're watching.** The signals that would confirm or challenge the view.

## What we'll cover

Each note sits in one of seven sections:

- **Equities.** Single names, indices and the earnings that move them.
- **FX.** Currency pairs, policy divergence and cross-border flows.
- **Fixed Income.** Government and corporate debt, yields and the shape of the curve.
- **Options & Futures.** Volatility, positioning and the contracts behind the price.
- **Commodities.** Energy, metals and agriculture, from production to price.
- **Real Estate.** Property markets, listed landlords and the cost of financing them.
- **Macro.** Cross-asset and economics: growth, inflation, labour and policy.

Where it helps, we lean on Christian's mathematics and data science background and Theo's economics to look at the numbers behind a story rather than just the headline.

> The aim is simple: one clear, well-supported idea every week.

## A note on views

Everything here is our own analysis, written for learning and discussion. None of it is investment advice.
`
  }
];
