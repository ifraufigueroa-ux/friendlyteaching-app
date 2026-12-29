// Words to mark inside each grammar example in step 6, by lesson and card
// order. "|" separates words; an empty entry marks nothing.

const F: Record<string, string[]> = {
  'a1-first-time-voting': ['was|were', 'There was', "wasn't|weren't", 'Were|was'],
  'a1-stopped-watching-news': ['stopped|talked|cooked', 'said|read', "didn't watch", 'Did|cook'],
  'a1-river-came-back': ['live|hear', 'comes', 'do not talk'],
  'a2-weekend-in-puerto-varas': ['went|took|made', 'stayed|started', 'Did|go|do', 'Was|was'],
  'a2-couldnt-sleep-from-news': ['was sitting|was thinking', 'was not crying', 'closed'],
  'a2-teacher-who-changed-me': ['was not', "didn't like|didn't have", 'was|did'],
  'a2-promise-to-myself': ['found|wrote|forgot', 'opened|called', 'did not write'],
  'b1-datacenter-town-meeting': ["have changed|have called|have emailed", "hasn't answered|haven't talked|haven't finished", 'Have|talked|Has|answered|asked'],
  'b1-vet-vaccine-adverse-effects': ['have been|has been', "haven't seen|hasn't had", 'Have|seen|have|Has|had|has', "haven't seen|saw"],
  'b1-which-gym-should-i-join': ['Quieter than|busy', 'More expensive|friendlier than', 'Better|farthest', 'closest|cheapest|smallest|most expensive', 'A bit|much|way', 'as bad as'],
  'b1-bakery-catch-up': ['was grabbing|were saying', 'was working|when|offered', 'was|thinking'],
  'b1-first-week-new-job': ["It's been|I've learned|I've met", 'took|was|on Monday', 'Nobody has given', "I've been cycling"],
  'b1-neighbour-never-talk-to': ["I've lived|for", "we've ever had", "I've been thinking", 'for seven years'],
  'b1-wow-coming-back': ['If|play', 'If you want|can invite', 'If you want to|there are', 'only if|want'],
  'b1-what-was-happening-when-i-was-born': ['used to cry|used to be', "didn't use to have", 'Did|use to go', 'used to be|Now'],
  'b1plus-voted-differently': ["I've been waiting", "We've been living|for eleven years", "I've been putting|I've been watching", "I've been doing|We've learned"],
  'b1plus-thirty-years-wall': ['had heard|had misread', "I'd been living|for", 'crossed|walked|turned', 'had built'],
  'b1plus-unfollow-without-telling': ["If|unfollowed|I'd|prefer", "If|had to|I'd be sending", "If|bumped|wouldn't lie", 'would I say'],
  'b1plus-stopped-reading-on-paper': ["have become|they've ever been", "We've raised|since", 'ago|was', "We've stopped editing"],
  'b2-off-the-beaten-path': ["I'd eat|Most days", "I'd meet|who'd say|I'd just end up", 'One night|came', "I'd treat|Every couple of weeks"],
  'b2-job-offer-dilemma': ['If|took', "I'd have to|would be", 'if|turned', 'If I take'],
  'b2-atc-go-around': ['should have called', "shouldn't have been", "If I'd known|I'd have put"],
  'b2-starting-3d-printing': ["If you'd rather|is|You'll save", "If|stuck|you'd be", "If I'd known|would've budgeted"],
  'b2-city-wiped-off-map': ['was built', 'was bombed|was dismantled', 'was simply left|was recorded extensively', 'were told'],
  'b2plus-three-breaches': ['had expired', 'had been wiped out', "wasn't until|who'd been", 'Had|been updated'],
  'c1-nations-apologised-late': ['Rarely have I seen', 'Not until|did|begin', 'No sooner has|ended|than'],
  'c1-livestock-guardian-dogs': ["It isn't|that|it's", 'What|is', 'What|was'],
};

export function languageFocus(lessonId: string, index: number): string[] {
  return (F[lessonId]?.[index] ?? '').split('|').filter(Boolean);
}
