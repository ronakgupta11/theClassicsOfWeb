---
title: "The 500 Mile Email"
description: "A legendary debugging story about email that wouldn't travel more than 500 miles"
date: "2002-11-24"
---

## The Problem

In 2002, the chairman of the statistics department at a university called IT support with an unusual problem: the department's email server couldn't send messages more than 500 miles away.

At first, the sysadmin thought it was a joke. But the chairman was serious. Emails to nearby universities worked fine. Emails to distant colleagues failed silently.

## The Investigation

The sysadmin started debugging:

- Local delivery worked
- Nearby destinations (< 500 miles) worked
- Far destinations failed
- No error messages in logs

The 500-mile radius was oddly consistent. Charlotte, NC worked. Richmond, VA didn't. Knoxville, TN worked. Nashville didn't.

## The Solution

After hours of investigation, the sysadmin discovered the issue:

During a recent Sendmail upgrade, the timeout value had been set to **zero**. The default timeout had been removed from the config.

With a zero timeout, Sendmail would only wait 0 milliseconds for a response. At the speed of light, a signal can travel roughly 186 miles in 1 millisecond.

**Round trip = ~500 miles in 3 milliseconds**

Close servers responded within this physical limitation. Distant ones didn't.

## The Lesson

Sometimes the most bizarre bugs have perfectly logical explanations. The speed of light created a 500-mile email barrier.

This story reminds us that:
- Network latency has physical constraints
- Configuration details matter
- The universe has rules that affect our code

## Sources

Originally told by Trey Harris on a mailing list in 2002. Later archived and shared widely across the internet.
