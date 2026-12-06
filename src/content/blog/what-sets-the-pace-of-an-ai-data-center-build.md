---
# confirmed publish date (America/New_York calendar date)
title: "What actually sets the pace of an AI data center build"
date: 2026-12-06
description: "Chips get the headlines, but power, long-lead equipment, rack density, and commissioning decide when AI capacity is ready. A practical view with public sources."
topics: ["ai-infrastructure"]
---

When people talk about how fast AI capacity can grow, the conversation usually starts with chips. That makes sense: they are the scarce, expensive, visible part. But a rack of accelerators does nothing until the building around it is energized, cooled, tested, and handed over. In my experience of how these programs work, that building side is where the calendar is set.

This is an industry-level view, with public sources for every number. Opinions are my own and do not represent my employer. I am not describing any specific project, site, or supplier.

## The scale, in public numbers

The International Energy Agency reports that electricity demand from data centres [grew 17% in 2025, and demand from AI-focused data centres grew 50%](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary). Its central projection has data centre consumption roughly doubling, from 485 TWh in 2025 to about 950 TWh in 2030, around 3% of global electricity demand.

In the United States, the Department of Energy summarized a Lawrence Berkeley National Laboratory study this way: data centers used [about 4.4% of U.S. electricity in 2023 (176 TWh) and could use 6.7% to 12% by 2028](https://www.energy.gov/articles/doe-releases-new-report-evaluating-increase-electricity-demand-data-centers).

The same IEA report adds a useful caution: bottlenecks across the value chain are reducing the likelihood of the more aggressive near-term scenarios, despite booming investment. Demand is not the constraint. Delivery is. Four things set the pace.

## 1. Power you can actually use

"We have a megawatt number" and "we can energize that load on a date" are very different statements. I find it helps to separate the words and ask which one is meant:

- **Contracted:** a commitment on paper.
- **Available:** capacity exists on the utility side.
- **Energized:** the connection, substation, and site electrical are built and live.
- **Ready for service:** energized, tested, cooled, and accepted by the operator.

Schedule surprises often come from treating the first word as if it were the last. The IEA recommends [reforming how data centre connection queues are managed and streamlining permitting timelines](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary), which tells you where the friction sits: outside the fence line, on dates you do not control.

## 2. Equipment that takes years to arrive

Some of the slowest items are not exotic. Large power transformers are custom-built, heavy, and made from constrained inputs. A 2024 Department of Energy report to Congress said that [36-month lead times were commonly quoted for large power transformers, with maximums as much as 60 months](https://www.energy.gov/sites/default/files/2024-10/EXEC-2022-001242%20-%20Large%20Power%20Transformer%20Resilience%20Report%20signed%20by%20Secretary%20Granholm%20on%207-10-24.pdf). The same report notes that before the pandemic an order could be placed with a lead time of under a year.

That number is for utility-scale units, and quotes vary by rating and specification, so check current figures for any real decision. The planning lesson holds anyway: the slowest item sets the earliest date for energization, and it sets that date on the day the order is placed. Ordering is therefore a schedule decision, not a purchasing task. It often has to be made while the design is still moving, which is uncomfortable and unavoidable.

## 3. Density changes the building

The jump in rack power is a facility problem, not just a hardware one. NVIDIA's own documentation for its GB200 NVL72 rack-scale system states that [rack power consumption is approximately 120 kW](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html). The same guide describes liquid cooling manifolds, cold plates on the processors, and leak detection as part of the system.

Read that as a delivery team. A rack like this needs electrical distribution sized for it, a liquid loop that has to be filled, flushed, pressure-tested, and verified, and a facility water plant that can reject the heat. Cooling stops being a background discipline and becomes a path-critical one. It also raises a design question I would want answered early: which rack will actually arrive, and how much flexibility does the hall keep if the next generation draws more?

## 4. Commissioning is where every slip lands

Integrated systems testing comes at the end of the program. Everything upstream that slips compresses it, and that is the part nobody wants to shorten, because it is where you learn whether the power, cooling, controls, and failure responses work together under load. With liquid-cooled racks there is more to prove: flow, temperature, alarms, and what happens when a pump or a power path is lost.

The risk is the pattern, not the test. When float disappears upstream, the temptation is to trade away test time to hold a date. I would rather decide that trade explicitly and in advance than discover it in the last two weeks.

## What I would do as a program lead

1. **Define "ready for service" in writing.** Use electrical and thermal terms: delivered power, cooling capacity, tested failure modes, handover criteria.
2. **Build the critical path from the slowest item backward.** Start with the utility date and the longest-lead equipment, not with construction milestones.
3. **Set design freeze points earlier than feels comfortable.** Long-lead orders force decisions; make them on purpose.
4. **Protect the commissioning window.** Treat it as fixed scope, not as float for upstream problems.
5. **Design for a range of densities.** The rack that arrives may not be the one you planned for; keep that uncertainty visible in the plan.
6. **Give cross-discipline dependencies one owner.** Power, cooling, controls, and networking each look fine alone. The gaps between them are where dates move.

None of this is new to anyone who has delivered critical infrastructure. What AI changes is the pressure: more power per square foot, less tolerance for waiting, and a supply chain that does not speed up on request. If you want the fundamentals behind data center and cloud delivery first, my short note on [basic cloud computing concepts](/mentoring/cloud-computing/) is a starting point, and [Thinking Strategically](/mentoring/thinking-strategically/) covers how I approach decisions when the path is unclear. More posts on this topic are collected under [AI infrastructure](/topics/ai-infrastructure/).

## What this is not

This is not a forecast, a view into any company's plans, or advice on any particular build. The figures above are public and dated; they will move. Where I give an opinion, it is one practitioner's reading of how the work tends to go.

## Sources

- IEA, [Key Questions on Energy and AI: Executive summary](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary).
- U.S. Department of Energy, [DOE Releases New Report Evaluating Increase in Electricity Demand from Data Centers](https://www.energy.gov/articles/doe-releases-new-report-evaluating-increase-electricity-demand-data-centers) (December 2024, summarizing the Lawrence Berkeley National Laboratory 2024 United States Data Center Energy Usage Report).
- U.S. Department of Energy, [Large Power Transformer Resilience Report to Congress](https://www.energy.gov/sites/default/files/2024-10/EXEC-2022-001242%20-%20Large%20Power%20Transformer%20Resilience%20Report%20signed%20by%20Secretary%20Granholm%20on%207-10-24.pdf) (July 2024).
- NVIDIA, [DGX GB Rack Scale Systems User Guide: Hardware](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html).
