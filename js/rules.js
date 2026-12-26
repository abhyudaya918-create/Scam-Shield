// Each rule has a name, points, a pattern to find, a pattern to ignore and a reason.
const RULES = [
  {
    name: "secret_request",
    points: 45,
    // an action word, then (in the same sentence) a secret word
    find: /\b(share|send|tell|give|enter|read|forward)\b.*\b(otp|pin|cvv|password|(verification|security|\d[ -]?digit) (code|number))\b/i,
    // a warning such as "do not share" is not a request
    ignore: /\b(do not|don't|don’t|never)\s+(share|send|tell|give|enter|read|forward)\b/i,
    reason: "It asks for a secret code or password. Do not share it."
  },
  {
    name: "threat",
    points: 30,
    find: /\b(account|a\/c|card|sim|electricity|power|number) will (be )?(block|blocked|suspended|closed|disconnected|locked|disabled)\b|\b(account|a\/c|card|sim|electricity|power|number) (is |has been )?(blocked|suspended|locked|disabled|on[- ]hold)\b|\bface (arrest|legal action)\b/i,
    reason: "It threatens you with a loss or penalty to rush you."
  },
  {
    name: "link",
    points: 20,
    find: /https?:\/\/|www\.|\[link\]/i,
    reason: "It contains a link. Do not open it unless you trust the sender."
  },
  {
    name: "urgency",
    points: 15,
    find: /\b(today|immediately|urgently)\b|\bwithin \d+ (hours|minutes)\b/i,
    reason: "It pushes you to act quickly. Take time to check first."
  },
  {
    name: "job",
    points: 35,
    find: /\b(earn|income|salary)\b.*\b(daily|per day|from home)\b|\bliking (videos|posts)\b/i,
    reason: "It offers easy money for little work."
  },
  {
    name: "prize",
    points: 50,
    // "one a" catches the common typo for "won a"
    find: /\b(you have|you've|you|u)( just)? (won|one a)\b|\blucky draw\b|\blottery\b/i,
    reason: "It says you won something. Be careful if you never entered."
  },
  {
    name: "fee",
    points: 35,
    find: /\bpay (rs\.? ?|₹ ?)\d+|\b(registration|processing|shipping|redelivery) fee\b/i,
    ignore: /\bno (registration |processing |shipping )?fee\b/i,
    reason: "It asks you to pay first. Check with the company directly."
  },
  {
    name: "kyc",
    points: 20,
    find: /\b(kyc|pan ?card|pan_card|pancard)\b/i,
    reason: "It asks about identity details. Check in the official app or branch."
  },
  {
    name: "update_details",
    points: 20,
    find: /\b(update|verify|confirm)\b.{0,30}\b(account|a\/c|details|info|address|document|pan|pancard|pan_card|kyc)\b/i,
    reason: "It asks you to update or confirm your details."
  },
  {
    name: "delivery_problem",
    points: 30,
    find: /\b(parcel|package|item|delivery)\b.*\b(on hold|stuck|unsuccessful|(could not|cannot|can't) be delivered|incomplete)\b|\bshipping address is invalid\b|\breschedule your (delivery|visit)\b/i,
    reason: "It says there is a delivery problem. Check in the courier's own app."
  },
  {
    name: "money_bait",
    points: 30,
    find: /\b(tax[- ]refund|unclaimed|redeem your points|loan\b.{0,40}\bapproved)\b/i,
    reason: "It offers money, a refund or rewards to get your attention."
  },
  {
    name: "send_money",
    points: 30,
    find: /\b(need|send( me)?) (rs\.? ?|₹ ?)\d+/i,
    reason: "It asks you to send money. Call the person on their old number."
  },
  {
    name: "secrecy",
    points: 25,
    find: /\b(do not|don't|don’t) tell\b/i,
    reason: "It asks you to keep it secret. Tell someone you trust."
  },
  {
    name: "officer",
    points: 20,
    find: /\b(contact|call)\b.{0,30}\bofficer\b/i,
    reason: "It asks you to contact an officer. Use an official number instead."
  },
  {
    name: "new_number",
    points: 30,
    find: /\b(my new number|changed my number|smashed mine|lost my phone)\b/i,
    reason: "It claims to be someone you know. Call their old number to check."
  },
  {
    name: "big_amount",
    points: 20,
    find: /\b\d+ ?(lakh|lakhs|crore|crores|million|millions|thousand|thousands)\b/i,
    reason: "It mentions a very large amount of money."
  },
  {
    name: "claim",
    points: 25,
    find: /\b(call|whatsapp|click|pay|send)\b.*\bto claim\b/i,
    reason: "It asks you to do something to claim a reward."
  },
  {
    name: "free_gift",
    points: 30,
    find: /\bfree (cruise|trip|holiday|vacation|iphone|phone|laptop|gift|recharge)\b/i,
    reason: "It offers something expensive for free."
  }
];