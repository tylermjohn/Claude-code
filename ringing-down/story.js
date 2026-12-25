// People, evenings and words. No logic beyond a few conditional lines.
(function (root) {
  'use strict';

  const PIP = 0, TAM = 1, EDDA = 2, ROS = 3, WYN = 4;
  const people = [
    { name: 'Pip', color: '#d98a1f' },
    { name: 'Tam', color: '#b23a2c' },
    { name: 'Edda', color: '#7a3f72' },
    { name: 'Ros', color: '#2f62a3' },
    { name: 'Wyn', color: '#667a2a' },
  ];

  const first = b => ({ t: 'first', b }), last = b => ({ t: 'last', b });
  const beside = (a, b) => ({ t: 'beside', a, b }), before = (a, b) => ({ t: 'before', a, b });
  const three = [PIP, TAM, EDDA], four = [PIP, TAM, EDDA, WYN], five = [PIP, TAM, EDDA, ROS, WYN];
  const quarrel = [[TAM, ROS]];

  // Both pairs, across, both pairs, across... then only the last pair.
  const X = [0, 2], I = [1], TURN = [2];
  const lead = [X, I, X, I, X, I, X, TURN];

  const acts = [
    {
      name: 'The inventory', when: 'Late August',
      text: ['The Water Board is going to flood this valley. You have been sent to Low Marren to count the church bells first.', 'It should take an afternoon.'],
      note: ['They have sent someone to count the bells. Clean shoes. Good ears, though; they stopped on the stairs to listen.', 'I shan’t mention my heart. It would only go in the report.'],
      need: 4,
    },
    {
      name: 'Harvest', when: 'September',
      text: ['You wrote to the Board that the count was taking longer than expected.', 'Wyn has come back to the tenor. That makes four. People have started leaving their windows open in the evenings.'],
      note: ['Four of us again. I had forgotten what the floor does when Wyn’s bell speaks.', 'The clerk asked today why we never repeat a row. I said, would you?'],
      need: 4,
    },
    {
      name: 'Two Harrows', when: 'October',
      text: ['Ros Harrow signed the Board’s papers before anyone else did. Her brother Tam has not spoken to her for eleven years.', 'She walked up the hill tonight and took the fourth rope without asking.'],
      note: ['Put Ros on four and Tam on two, with me between. That is all I have ever been for, with those two.', 'I would like to see them pass each other once. It can’t be done while I am standing here.'],
      need: 4, must: ['cannot'],
    },
    {
      name: 'The empty place', when: 'November',
      text: ['Edda Marsh died on Sunday, in her chair, with her boots on.', 'No one will take the third rope. No one will tie it up, either.'],
      note: ['If you are reading this, you have found the notebook, and I am not on the third.', 'Don’t close up the gap. Reach over it. You will find you can.'],
      need: 5, must: ['pass', 'turn'],
    },
    {
      name: 'The last evening', when: 'December',
      text: ['The lorry comes for the bells in the morning. The water is at the lychgate.', 'There is one thing left that four bells can say, and it is everything.'],
      note: ['Four bells can say twenty-four things. I rang them all once, in 1931, and my hands shook for a day.', 'I would have liked to hear it from the lane.'],
      need: 1,
    },
  ];

  const rings = [
    // I. Three bells -----------------------------------------------------
    {
      id: 'count', act: 0, who: EDDA, at: 'tower', title: 'Counting',
      bells: three, wishes: [{ t: 'row', r: [TAM, PIP, EDDA] }], max: 1,
      say: [[EDDA, 'You can’t count bells by looking. Tap between Pip and Tam. Let them change places.']],
      teach: 'Tap the crossing between two bells.',
      after: [[PIP, 'I went second! I’ve never gone second.'], [EDDA, 'There. That’s one change. Write that down.']],
      hint: 'There are two crossings. You want the one between Pip and Tam.',
      note: 'They tapped the bell frame first, like a cow’s flank. Good.',
    },
    {
      id: 'heavy', act: 0, who: TAM, at: 'farm', title: 'A heavy thing', after_: 'count',
      bells: three, wishes: [first(EDDA)], max: 2,
      say: [[TAM, 'Bring Edda to the front. She’ll not get there in one go. A bell’s a heavy thing. It moves one place at a time.']],
      teach: 'Bring Edda to the front. A bell moves one place in each change.',
      after: [[EDDA, 'First at my age.'], [TAM, 'Don’t get used to it.']],
      hint: 'Edda is last. She has to pass Tam, and then Pip.',
      note: 'Tam talked for a whole minute. I counted.',
    },
    {
      id: 'home', act: 0, who: PIP, at: 'mill', title: 'There and back', after_: 'heavy',
      bells: three, wishes: [last(PIP)], home: true, max: 4,
      say: [[PIP, 'Can I go all the way to the end? And then come home?'], [EDDA, 'We always come home. Pip, Tam, Edda. That’s called rounds. It’s how people know we meant it.']],
      teach: 'Take Pip to the end, then finish in the order you began.',
      after: [[PIP, 'It’s different at the end. You can hear everyone.']],
      hint: 'Pip crosses twice to reach the end. The same two crossings lead home.',
      note: 'Pip cried on the stairs about the mill. Then asked if fish would live in the bedroom.',
    },
    {
      id: 'true', act: 0, who: EDDA, at: 'inn', title: 'Never twice', after_: 'home',
      bells: three, wishes: [last(PIP)], home: true, once: true, max: 6,
      say: [[EDDA, 'Now do that again, but don’t go home the way you came. We never ring the same row twice. If we do, it’s called false, and I make everyone start over.']],
      teach: 'Pip to the end, then home, without repeating a row.',
      after: [[EDDA, 'Six rows. That’s everything three bells can say. You’ve just rung all of it.'], [TAM, 'So that’s your count done, is it?'], [null, 'You say you may need to check a few things.']],
      hint: 'You can’t turn back, so keep going round. Use one crossing, then the other, and don’t stop at the end.',
      note: 'They said they needed to check a few things. Ha.',
    },

    // II. Four bells -----------------------------------------------------
    {
      id: 'both', act: 1, who: WYN, at: 'forge', title: 'Two at once',
      bells: four, wishes: [{ t: 'row', r: [TAM, PIP, WYN, EDDA] }], max: 1, gives: 'pairs',
      say: [[WYN, 'With four, two pairs can cross in one go. Choose both, then ring.']],
      teach: 'Choose two crossings, then ring them together.',
      after: [[WYN, 'That’s the sound I missed.']],
      hint: 'Choose the first crossing and the last one, then press Ring.',
      note: 'Wyn’s rope hand has healed crooked. Doesn’t matter. The bell knows the hand.',
    },
    {
      id: 'backwards', act: 1, who: PIP, at: 'mill', title: 'Backwards', after_: 'both',
      bells: four, wishes: [{ t: 'row', r: [WYN, EDDA, TAM, PIP] }], max: 4,
      say: [[PIP, 'Can you ring us inside out? Biggest first and me last?']],
      teach: 'Turn the whole order round.',
      after: [[PIP, 'It sounds like walking upstairs.'], [WYN, 'It’s harvest. Ring what you like.']],
      hint: 'Everyone has somewhere to go, so keep everyone moving. Outside pairs, then the middle, then again.',
      note: 'Upstairs! Sixty years, and I never heard that.',
    },
    {
      id: 'supper', act: 1, who: null, at: 'inn', title: 'Harvest supper', after_: 'both', free: true,
      bells: four, count: 6, wishes: [], home: true, once: true, max: 14,
      say: [[EDDA, 'No one’s asking for anything tonight. They only want to hear the bells while they eat. Ring what you like, and come home when you’re ready.']],
      teach: 'Ring anything you like. Six rows or more, never the same row twice, then home.',
      after: [[null, 'Down the hill, someone has propped the inn door open with a chair.']],
      react: s => s.len >= 12 ? [[WYN, 'The pudding went cold. No one minded.']] : null,
      hint: 'There is no right way. If you want a shape to follow, cross both pairs, then the middle, and keep going.',
      note: 'They rang whatever they liked and it was theirs. I kept the ribbon.',
    },
    {
      id: 'turns', act: 1, who: WYN, at: 'school', title: 'Everyone leads', after_: 'both',
      bells: four, wishes: [first(TAM), first(EDDA), first(WYN)], home: true, once: true, max: 10,
      say: [[WYN, 'The school shuts on Friday. There’s eleven of them left. They’ve always taken turns at the front of the line.']],
      teach: 'Let everyone lead at least once, then come home.',
      after: [[WYN, 'They heard it. They were lined up at the gate.']],
      react: s => s.len === 8 ? [[EDDA, 'Did you see the shape of that? Everyone out, everyone back. That’s called a plain hunt. It’s the oldest one there is.']] : null,
      hint: 'Both pairs cross, then the middle, then both pairs again. Let it carry you round.',
      note: 'Eleven children and one line. Rang it plain. Plain was right.',
    },
    {
      id: 'uphill', act: 1, who: TAM, at: 'farm', title: 'The top field', after_: 'both', extra: true,
      bells: four, wishes: [last(TAM), first(EDDA)], home: true, once: true, max: 7,
      say: [[TAM, 'I’m ploughing the top field. I know. It’ll be a shore by spring. Ring me to the back while I finish, and put Edda in front.']],
      teach: 'Tam last once, Edda first once, and home before the light goes.',
      after: [[TAM, 'Straightest furrow I’ve cut.']],
      hint: 'Start with the middle pair. After that there is no light to waste.',
      note: 'Ploughing for a lake. I understand it completely.',
    },

    // III. Five bells ----------------------------------------------------
    {
      id: 'between', act: 2, who: ROS, at: 'lower', title: 'Someone between',
      bells: five, apart: quarrel, wishes: [beside(PIP, ROS)], home: true, once: true, max: 4,
      say: [[ROS, 'I’ll ring. I won’t ring next to him.'], [TAM, 'Tell her that suits me.'], [EDDA, 'Then somebody will always have to be between you. It’s usually me.']],
      teach: 'Tam and Ros must never be side by side. Bring Pip beside Ros, then home.',
      after: [[PIP, 'Your hands are cold.'], [ROS, 'It’s a cold house. Always was.']],
      hint: 'Pip needs to go up and Ros needs to come down. They can both move in the same change.',
      note: 'Pip just took hold of Ros’s hand. Eleven years, and nobody else thought of it.',
    },
    {
      id: 'cannot', act: 2, who: TAM, at: 'farm', title: 'What Tam asked', after_: 'between', impossible: true,
      bells: five, apart: quarrel, wishes: [before(ROS, TAM)], home: true, once: true, max: 12,
      say: [[TAM, 'Dad’s will put me first and her after. All of it was in that order. I’d like to hear it the other way round. Once. I’ll not stand next to her for it, mind.']],
      teach: 'Ros before Tam, without the two of them ever being side by side.',
      hint: 'To change order they would have to pass, and to pass they would have to stand side by side.',
      lay: [[EDDA, 'You’ve seen it, haven’t you? They can’t get past each other without touching. Some things can’t be rung. Lay it down.'], [EDDA, 'Not for good. Just for now.']],
      note: 'It can be rung. Not with five of us. I didn’t tell them how I knew.',
    },
    {
      id: 'wyn', act: 2, who: WYN, at: 'forge', title: 'A letter from the city', after_: 'between',
      bells: five, apart: quarrel, wishes: [first(WYN)], home: true, once: true, max: 12,
      say: [[WYN, 'They’ve offered me work in the city. I’ve never been first at anything. I’d want to know what it’s like before I answer.']],
      teach: 'Bring Wyn from last to first, keep Tam and Ros apart, then home.',
      after: [[WYN, 'Quiet, at the front. Nobody to follow.']],
      hint: 'Wyn has four places to travel. Someone must stay between Tam and Ros as Wyn goes by.',
      note: 'Wyn will take it. Wyn should take it.',
    },
    {
      id: 'neighbours', act: 2, who: ROS, at: 'mill', title: 'Neighbours', after_: 'between',
      bells: five, apart: quarrel, wishes: [beside(PIP, ROS), beside(WYN, TAM)], home: true, once: true, max: 7,
      say: [[ROS, 'I’ve been taking eggs down to the mill, and Wyn’s been mending Tam’s gate. Nobody has said anything about it. You could ring that.']],
      teach: 'Pip beside Ros, Wyn beside Tam, and home.',
      after: [[ROS, 'That’s all it was. Eggs.']],
      hint: 'Begin just as you did when Ros first came. Then think about Wyn.',
      note: 'Eggs, she says.',
    },
    {
      id: 'edda', act: 2, who: EDDA, at: 'tower', title: 'The length of the tower', after_: 'between', extra: true,
      bells: five, apart: quarrel, wishes: [first(EDDA), last(EDDA)], home: true, once: true, max: 12,
      say: [[EDDA, 'Humour me. I’d like to go all the way to the front tonight, and all the way to the back. Then I’ll sit down.']],
      teach: 'Edda first, Edda last, then home, with Tam and Ros apart.',
      after: [[EDDA, 'Thank you. I wanted to see it from both ends.']],
      hint: 'If Edda leaves the middle, somebody must take her place there first.',
      note: 'Seen it from both ends now.',
    },

    // IV. The empty place ------------------------------------------------
    {
      id: 'rope', act: 3, who: PIP, at: 'tower', title: 'For Edda', muffled: true, gives: 'reach',
      bells: five, gap: 2, wishes: [last(PIP)], home: true, once: true, max: 10,
      say: [[PIP, 'I don’t know how to get past where she was.']],
      teach: 'Edda’s place stays where it is. Pip to the end, then home.',
      after: [[WYN, 'You just reach over, I think.'], [PIP, 'I left her a space each time.']],
      hint: 'The bells on either side of the empty place can cross each other over it.',
      note: 'This is the one I am sorry about.',
    },
    {
      id: 'pass', act: 3, who: TAM, at: 'farm', title: 'What Tam asked', after_: 'rope', apart: quarrel,
      bells: five, gap: 2, wishes: [before(ROS, TAM)], home: true, once: true, max: 6,
      say: [[TAM, 'That thing I asked for. Edda said it couldn’t be rung.'], [ROS, 'It couldn’t. She was in the way.']],
      teach: 'Ros before Tam, without the two of them ever being side by side.',
      after: [[null, 'They pass each other in the one place where she always stood.'], [TAM, 'All right, Ros.'], [ROS, 'All right.']],
      hint: 'Look at who is on either side of Edda’s place.',
      note: 'I would have been on the lane, listening for this one.',
    },
    {
      id: 'again', act: 3, who: WYN, at: 'forge', title: 'What hands remember', after_: 'rope', gives: 'again',
      bells: five, gap: 2, wishes: [first(TAM), first(ROS), first(WYN)], home: true, once: true, max: 8,
      way: [X, I, X, I, X, I, X, I],
      say: [[WYN, 'I go on the first. Learn this before I do. When you’ve rung a bit you like, say “again”. Our hands will do it over without you.']],
      teach: 'Everyone leads, then home. Ring the start of a pattern, then press Again.',
      after: [[WYN, 'There. You don’t have to hold all of it. We’ve got some.']],
      hint: 'Both outside pairs, then across the gap. That’s the whole pattern. Then say “again”.',
      note: 'Sixty years of ringing is mostly the same small thing, again.',
    },
    {
      id: 'side', act: 3, who: ROS, at: 'lower', title: 'Side by side', after_: 'pass',
      bells: five, gap: 2, wishes: [beside(TAM, ROS)], home: true, once: true, max: 8,
      say: [[ROS, 'Put us next to each other. Once.'], [TAM, 'Don’t make a thing of it.']],
      teach: 'Tam and Ros side by side, then home.',
      after: [[null, 'Neither of them says anything. Tam holds the door for her on the way down.']],
      hint: 'One of them must cross the empty place, and the other must not.',
      note: 'I hope they are being unbearable about it.',
    },
    {
      id: 'turn', act: 3, who: PIP, at: 'mill', title: 'The turn', after_: 'again',
      bells: five, gap: 2, wishes: [first(TAM), first(ROS), first(WYN)], end: [PIP, ROS, EDDA, WYN, TAM], once: true, count: 9, max: 8,
      say: [[PIP, 'We go on Thursday. It’s a new house. It’s got the same number of rooms.'], [PIP, 'Can we do one where I come back and I’m home, but everyone else is somewhere different?']],
      teach: 'Everyone leads. Finish with Pip first and the others moved: Ros, Wyn, Tam.',
      after: [[PIP, 'That’s what it’s like.'], [null, 'In Edda’s notebook, beside a drawing of this shape, she has written: do this three times.']],
      hint: 'Ring it plain, as Wyn showed you. At the very last change, don’t cross the gap. Cross only the last pair.',
      note: 'The turn. One small thing done differently at the end, and the whole road opens. Do this three times.',
    },
    {
      id: 'lamps', act: 3, who: null, at: 'inn', title: 'Lamps', after_: 'again', extra: true,
      bells: five, gap: 2, wishes: [], count: 12, home: true, once: true, max: 14,
      say: [[null, 'The electricity is off for good. All along the lane there are lamps, and people carrying chairs.']],
      teach: 'Twelve different rows, then home. Let the bells give them time.',
      after: [[null, 'The last lamp goes over the hill during the last row.']],
      hint: 'Find four changes that don’t bring anyone home, and say “again”.',
      note: 'Leave the lamp in the west window. I always have.',
    },

    // V. Everything ------------------------------------------------------
    {
      id: 'everything', act: 4, who: null, at: 'tower', title: 'Everything', finale: true,
      bells: five, gap: 2, wishes: [], count: 24, home: true, once: true, max: 24,
      way: lead.concat(lead, lead),
      say: [[WYN, 'I got the early bus back.'], [PIP, 'We walked. It’s only four miles.'], [ROS, 'All of it, then.'], [TAM, 'All of it.']],
      teach: 'All twenty-four rows, never the same row twice, and home.',
      hint: 'The shape you rang for Pip, with the turn at the end. Three times, the notebook says.',
      note: 'I would have liked to hear it from the lane.',
    },
  ];
  rings.forEach(r => { if (r.id === 'turn') r.way = lead; });

  const finale = {
    before: ['Rounds. Pip, Tam, a space, Ros, Wyn.', 'They keep ringing it, and they are all looking at you.'],
    prompt: 'Take the third rope.',
    after: ['You have been in Low Marren since August. You have never touched a bell.', 'It is heavier than you thought, and then it isn’t.'],
    ledger: 'In the morning the lorry comes. The Board’s form has one line on it.',
    choices: [
      { id: 'five', label: 'Bells: five', text: ['All five go over the hill. In the new church, the third rope stays looped on its hook until your train gets in on Sundays.', 'Pip saves you a place. It’s the one in the middle.'] },
      { id: 'four', label: 'Bells: four', text: ['Four go over the hill. The Board never sends anyone to check.', 'In dry summers people row out and say they can hear the third bell, down there. A bell can’t ring under water. You’ve never told them so.'] },
    ],
    last: 'Years later someone asks you how many bells there were at Low Marren. You say five.',
  };

  // Said by Edda while she is alive, remembered afterwards.
  const nudges = {
    light: 'The light’s gone before we got home. Step back a little and find something shorter.',
    twice: 'We’ve rung that row already. Nothing’s broken. Go another way.',
    early: 'That would take us home too soon. There’s more to ring first.',
    apart: 'That would put them side by side.',
    gap: ['Nobody touches Edda’s rope.', 'It’s still hanging as she left it.', 'Not that one.'],
  };

  const api = { people, acts, rings, finale, nudges, lead };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Story = api;
})(typeof window !== 'undefined' ? window : globalThis);
