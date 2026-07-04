/**
 * Parliamentary Procedure Reference Data
 * Based on Robert's Rules of Order Newly Revised (12th ed)
 */

window.MOTIONS_DATA = [
  // PRIVILEGED MOTIONS (Precedence 12 down to 9)
  {
    section: "§21",
    category: "Privileged",
    precedence: 12,
    name: "Adjourn",
    goal: "Close meeting",
    youSay: "I move to adjourn",
    interrupt: "No",
    second: "Yes",
    debate: "No",
    amend: "No",
    vote: "Majority",
    note: "Closes the meeting immediately. Cannot be reconsidered."
  },
  {
    section: "§20",
    category: "Privileged",
    precedence: 11,
    name: "Recess",
    goal: "Take break",
    youSay: "I move to recess for [time]",
    interrupt: "No",
    second: "Yes",
    debate: "No",
    amend: "Yes",
    vote: "Majority",
    note: "Takes a short intermission. Can be amended as to the length of the recess."
  },
  {
    section: "§19",
    category: "Privileged",
    precedence: 10,
    name: "Question of Privilege",
    goal: "Register complaint",
    youSay: "I rise to a question of privilege",
    interrupt: "Yes",
    second: "No",
    debate: "No",
    amend: "No",
    vote: "None",
    note: "Used for urgent matters regarding comfort, safety, or rights of the assembly (e.g., sound, temperature). Ruled on by Chair."
  },
  {
    section: "§18",
    category: "Privileged",
    precedence: 9,
    name: "Orders of the Day",
    goal: "Make follow agenda",
    youSay: "I call for the orders of the day",
    interrupt: "Yes",
    second: "No",
    debate: "No",
    amend: "No",
    vote: "None",
    note: "Forces the group to return to the scheduled agenda. Requires a 2/3 vote to refuse to proceed to the orders."
  },

  // SUBSIDIARY MOTIONS (Precedence 8 down to 2)
  {
    section: "§17",
    category: "Subsidiary",
    precedence: 8,
    name: "Lay on the Table",
    goal: "Lay aside temporarily",
    youSay: "I move to lay the question on the table",
    interrupt: "No",
    second: "Yes",
    debate: "No",
    amend: "No",
    vote: "Majority",
    note: "Temporarily sets aside the pending motion to handle more urgent business. Can be taken from the table later."
  },
  {
    section: "§16",
    category: "Subsidiary",
    precedence: 7,
    name: "Previous Question",
    goal: "Close debate / Vote immediately",
    youSay: "I move the previous question",
    interrupt: "No",
    second: "Yes",
    debate: "No",
    amend: "No",
    vote: "2/3",
    note: "Ends debate and prevents further amendments. If passed, the assembly votes immediately on the pending motion."
  },
  {
    section: "§15",
    category: "Subsidiary",
    precedence: 6,
    name: "Limit or Extend Debate",
    goal: "Limit or extend debate",
    youSay: "I move that debate be limited to...",
    interrupt: "No",
    second: "Yes",
    debate: "No",
    amend: "Yes",
    vote: "2/3",
    note: "Alters the standard limits of debate (e.g., number of speeches, length of speeches, or total time)."
  },
  {
    section: "§14",
    category: "Subsidiary",
    precedence: 5,
    name: "Postpone to a Certain Time",
    goal: "Postpone to a certain time",
    youSay: "I move to postpone the motion to [time/date]",
    interrupt: "No",
    second: "Yes",
    debate: "Yes",
    amend: "Yes",
    vote: "Majority",
    note: "Delays consideration of the pending motion to a specified time or meeting."
  },
  {
    section: "§13",
    category: "Subsidiary",
    precedence: 4,
    name: "Refer to Committee",
    goal: "Refer to committee",
    youSay: "I move to refer the motion to...",
    interrupt: "No",
    second: "Yes",
    debate: "Yes",
    amend: "Yes",
    vote: "Majority",
    note: "Sends the pending motion to a committee for further study, investigation, or refinement."
  },
  {
    section: "§12",
    category: "Subsidiary",
    precedence: 3,
    name: "Amend",
    goal: "Modify wording of motion",
    youSay: "I move to amend the motion by...",
    interrupt: "No",
    second: "Yes",
    debate: "Yes",
    amend: "Yes",
    vote: "Majority",
    note: "Modifies the wording of a pending motion. Must be germane (relevant) to the main motion."
  },
  {
    section: "§11",
    category: "Subsidiary",
    precedence: 2,
    name: "Postpone Indefinitely",
    goal: "Kill main motion",
    youSay: "I move that the motion be postponed indefinitely",
    interrupt: "No",
    second: "Yes",
    debate: "Yes",
    amend: "No",
    vote: "Majority",
    note: "Kills the pending main motion for the remainder of the session without taking a direct vote on it."
  },

  // MAIN MOTION (Precedence 1)
  {
    section: "§10",
    category: "Main",
    precedence: 1,
    name: "Main Motion",
    goal: "Bring business before assembly",
    youSay: "I move that [or to]...",
    interrupt: "No",
    second: "Yes",
    debate: "Yes",
    amend: "Yes",
    vote: "Majority",
    note: "Introduces a new item of business or proposal to the assembly. Can only be made when no other motion is pending."
  },

  // INCIDENTAL MOTIONS (No precedence)
  {
    section: "§23",
    category: "Incidental",
    precedence: null,
    name: "Point of Order",
    goal: "Enforce rules",
    youSay: "Point of order",
    interrupt: "Yes",
    second: "No",
    debate: "No",
    amend: "No",
    vote: "None",
    note: "Used to call attention to a violation of the rules. The Chair must make a ruling (no vote is taken)."
  },
  {
    section: "§24",
    category: "Incidental",
    precedence: null,
    name: "Appeal",
    goal: "Submit matter to assembly",
    youSay: "I appeal from the decision of the chair",
    interrupt: "Yes",
    second: "Yes",
    debate: "Varies",
    amend: "No",
    vote: "Majority or tie",
    note: "Allows the assembly to vote on whether to sustain or overturn a ruling made by the Chair. A tie vote sustains the Chair."
  },
  {
    section: "§25",
    category: "Incidental",
    precedence: null,
    name: "Suspend Rules",
    goal: "Suspend rules",
    youSay: "I move to suspend the rules which [rule]",
    interrupt: "No",
    second: "Yes",
    debate: "No",
    amend: "No",
    vote: "2/3",
    note: "Allows the assembly to temporarily set aside a procedural rule, provided it doesn't conflict with bylaws."
  },
  {
    section: "§26",
    category: "Incidental",
    precedence: null,
    name: "Object to Consideration",
    goal: "Avoid main motion altogether",
    youSay: "I object to the consideration of the question",
    interrupt: "Yes",
    second: "No",
    debate: "No",
    amend: "No",
    vote: "2/3 against",
    note: "Used to prevent discussion on an embarrassing, irrelevant, or undesirable main motion. Must be raised before debate starts."
  },
  {
    section: "§27",
    category: "Incidental",
    precedence: null,
    name: "Divide Motion",
    goal: "Divide motion",
    youSay: "I move to divide the question",
    interrupt: "No",
    second: "Yes",
    debate: "No",
    amend: "Yes",
    vote: "Majority",
    note: "Splits a motion that contains multiple independent parts into separate motions to be debated and voted on individually."
  },
  {
    section: "§29",
    category: "Incidental",
    precedence: null,
    name: "Division of the Assembly",
    goal: "Demand rising vote",
    youSay: "I call for a division",
    interrupt: "Yes",
    second: "No",
    debate: "No",
    amend: "No",
    vote: "None",
    note: "Requires the Chair to retake a close voice or show-of-hands vote as a standing (rising) count. Can be called immediately after a vote announcement."
  },
  {
    section: "§33",
    category: "Incidental",
    precedence: null,
    name: "Parliamentary Inquiry",
    goal: "Parliamentary law question",
    youSay: "Parliamentary inquiry",
    interrupt: "Yes (urgent)",
    second: "No",
    debate: "No",
    amend: "No",
    vote: "None",
    note: "A question directed to the Chair requesting information about parliamentary rules as they apply to the current business."
  },
  {
    section: "§33",
    category: "Incidental",
    precedence: null,
    name: "Request for Information",
    goal: "Request information",
    youSay: "Request for information",
    interrupt: "Yes (urgent)",
    second: "No",
    debate: "No",
    amend: "No",
    vote: "None",
    note: "A request for factual information relevant to the business on the floor. Directed to the Chair or, through the Chair, to another member."
  },

  // MOTIONS THAT BRING A QUESTION AGAIN BEFORE THE ASSEMBLY (No precedence)
  {
    section: "§34",
    category: "Bring Again",
    precedence: null,
    name: "Take from the Table",
    goal: "Take matter from table",
    youSay: "I move to take from the table...",
    interrupt: "No",
    second: "Yes",
    debate: "No",
    amend: "No",
    vote: "Majority",
    note: "Resumes discussion on a motion that was previously laid on the table. Only allowed when no other business is pending."
  },
  {
    section: "§35",
    category: "Bring Again",
    precedence: null,
    name: "Rescind / Amend Something Previously Adopted",
    goal: "Cancel or change previous action",
    youSay: "I move to rescind/amend something previously adopted...",
    interrupt: "No",
    second: "Yes",
    debate: "Yes",
    amend: "Yes",
    vote: "Varies",
    note: "Used to strike out or modify a previously adopted motion. Requires: (a) 2/3 vote, (b) majority vote with previous notice, or (c) majority vote of entire membership."
  },
  {
    section: "§37",
    category: "Bring Again",
    precedence: null,
    name: "Reconsider",
    goal: "Reconsider motion",
    youSay: "I move to reconsider the vote on...",
    interrupt: "No",
    second: "Yes",
    debate: "Varies",
    amend: "No",
    vote: "Majority",
    note: "Brings back a motion voted on earlier in the same meeting for a new discussion and vote. Must be moved by someone who voted on the winning side."
  }
];

window.SCENARIOS_DATA = [
  {
    id: "close_meeting",
    title: "I want to end the meeting",
    situation: "The agenda is complete, or it's late, and you want to formally close the meeting and go home.",
    action: "Make a motion to **Adjourn**.",
    youSay: "I move to adjourn.",
    explanation: "This is a privileged motion of the highest precedence. It requires a second, is not debatable or amendable, and requires a majority vote. It cannot interrupt a speaker.",
    motionName: "Adjourn"
  },
  {
    id: "take_break",
    title: "I want to take a short break",
    situation: "You need a brief recess for recessing, counting ballots, or resting during a long meeting.",
    action: "Make a motion to **Recess**.",
    youSay: "I move to recess for [X minutes].",
    explanation: "This requires a second, is not debatable, but can be amended (e.g. to change the duration). It requires a majority vote.",
    motionName: "Recess"
  },
  {
    id: "room_too_hot",
    title: "The room is too hot/cold, noisy, or uncomfortable",
    situation: "The physical conditions of the room are interfering with the meeting, or there is an urgent matter of personal comfort.",
    action: "Rise to a **Question of Privilege**.",
    youSay: "I rise to a question of privilege.",
    explanation: "You can interrupt a speaker to make this request. It does not require a second, is not debatable or amendable, and is ruled on immediately by the Chair.",
    motionName: "Question of Privilege"
  },
  {
    id: "agenda_ignored",
    title: "We are deviating from the scheduled agenda",
    situation: "The group has gotten off track or is discussing items out of order from the adopted agenda.",
    action: "Call for the **Orders of the Day**.",
    youSay: "I call for the orders of the day.",
    explanation: "You can interrupt a speaker to call for this. It does not require a second, is not debatable or amendable. The Chair must return to the agenda unless 2/3 of the assembly votes otherwise.",
    motionName: "Orders of the Day"
  },
  {
    id: "set_aside_temporary",
    title: "I want to set aside this issue temporarily to handle urgent business",
    situation: "A motion is being discussed, but something much more urgent has come up that needs to be addressed first.",
    action: "Make a motion to **Lay on the Table**.",
    youSay: "I move to lay the question on the table.",
    explanation: "This requires a second, is not debatable or amendable, and requires a majority vote. It temporarily puts the motion aside so other business can be handled.",
    motionName: "Lay on the Table"
  },
  {
    id: "stop_debate",
    title: "I want to stop discussion and vote right now",
    situation: "Members are repeating arguments, debate is dragging on, and you want to force an immediate vote on the pending motion.",
    action: "Move the **Previous Question** (often called 'calling the question').",
    youSay: "I move the previous question.",
    explanation: "This requires a second, is not debatable or amendable, and requires a **2/3 vote** to pass. If it passes, all debate stops and the assembly votes immediately.",
    motionName: "Previous Question"
  },
  {
    id: "change_speaking_rules",
    title: "I want to change the time limits on debate",
    situation: "You want to limit everyone to 2-minute speeches, or allow someone to speak longer than standard rules allow.",
    action: "Move to **Limit or Extend Debate**.",
    youSay: "I move that debate be limited to [e.g., 5 minutes per speaker].",
    explanation: "This requires a second, is not debatable, is amendable (as to time limits), and requires a **2/3 vote** to pass.",
    motionName: "Limit or Extend Debate"
  },
  {
    id: "postpone_later",
    title: "I want to delay this discussion until later or next meeting",
    situation: "The assembly needs more time to think about a motion, or wants to wait for a specific person to arrive later in the meeting.",
    action: "Move to **Postpone to a Certain Time**.",
    youSay: "I move to postpone the motion to [e.g., 3:00 PM / our next monthly meeting].",
    explanation: "This requires a second, is debatable and amendable, and requires a majority vote. It places the motion on the agenda for the specified time.",
    motionName: "Postpone to a Certain Time"
  },
  {
    id: "send_to_committee",
    title: "This needs more study or rewriting before we vote",
    situation: "The motion is complex, lacks detail, or needs professional drafting, and would be better handled by a small group.",
    action: "Move to **Refer to a Committee**.",
    youSay: "I move to refer the motion to a committee of [e.g., 3 members appointed by the Chair].",
    explanation: "This requires a second, is debatable and amendable (to specify committee size, selection, or instructions), and requires a majority vote.",
    motionName: "Refer to Committee"
  },
  {
    id: "change_wording",
    title: "I want to edit or amend the text of the motion",
    situation: "You support the main idea but want to change specific words, add a clause, or strike out some text.",
    action: "Move to **Amend**.",
    youSay: "I move to amend the motion by [adding/striking out/substituting] ...",
    explanation: "This requires a second, is debatable, and is amendable. It requires a majority vote. The amendment must be germane (relevant) to the main motion.",
    motionName: "Amend"
  },
  {
    id: "kill_motion",
    title: "I want to kill this motion without taking a direct vote on it",
    situation: "A motion has been introduced that you think is a bad idea, and you want to dispose of it for the rest of the meeting without voting 'yes' or 'no' on it directly.",
    action: "Move to **Postpone Indefinitely**.",
    youSay: "I move that the motion be postponed indefinitely.",
    explanation: "This requires a second, is debatable (which allows discussing the merits of the main motion), is not amendable, and requires a majority vote. If passed, the main motion is killed for this session.",
    motionName: "Postpone Indefinitely"
  },
  {
    id: "propose_new_idea",
    title: "I want to introduce a new proposal or action item",
    situation: "No business is currently being discussed, and you want to propose a new course of action for the assembly to take.",
    action: "Make a **Main Motion**.",
    youSay: "I move that [or to] ...",
    explanation: "This is the basic way to bring business before the group. It can only be made when no other motion is pending. It requires a second, is debatable and amendable, and requires a majority vote.",
    motionName: "Main Motion"
  },
  {
    id: "rule_broken",
    title: "A rule or standard procedure is being violated",
    situation: "The Chair or another member is breaking meeting rules (e.g., allowing debate on a non-debatable motion, or not following the agenda).",
    action: "Rise to a **Point of Order**.",
    youSay: "Point of order!",
    explanation: "You can interrupt a speaker. It does not require a second, is not debatable or amendable. You state what rule was broken, and the Chair makes a ruling (no vote is taken).",
    motionName: "Point of Order"
  },
  {
    id: "disagree_with_chair",
    title: "I disagree with a ruling the Chair just made",
    situation: "The Chair ruled on a point of order or other matter, and you believe the decision was wrong and want the assembly to decide.",
    action: "Make an **Appeal**.",
    youSay: "I appeal from the decision of the chair.",
    explanation: "Must be made immediately after the Chair's ruling and can interrupt a speaker. Requires a second. It is debatable in most cases. A majority or tie vote sustains the Chair's decision.",
    motionName: "Appeal"
  },
  {
    id: "do_something_against_rules",
    title: "I want to temporarily bypass a rule of order",
    situation: "You want to let a guest speak out of turn, or skip a routine report, which is technically against the regular rules of order.",
    action: "Move to **Suspend the Rules**.",
    youSay: "I move to suspend the rules to allow...",
    explanation: "Requires a second, is not debatable or amendable, and requires a **2/3 vote** to pass. You cannot suspend bylaws.",
    motionName: "Suspend Rules"
  },
  {
    id: "avoid_offensive_motion",
    title: "I want to prevent an inappropriate motion from being discussed at all",
    situation: "Someone has introduced a main motion that is highly offensive, embarrassing, or divisive, and you want to stop it before debate even begins.",
    action: "Rise to **Object to the Consideration of the Question**.",
    youSay: "I object to the consideration of the question.",
    explanation: "Must be raised before any debate or subsidiary motions have started. Can interrupt a speaker. Does not require a second, is not debatable or amendable. A **2/3 vote against consideration** kills the motion immediately.",
    motionName: "Object to Consideration"
  },
  {
    id: "vote_separately",
    title: "A motion has multiple independent parts and I want separate votes",
    situation: "A motion proposes buying a printer and buying a desk. You want to discuss and vote on these two items separately.",
    action: "Move to **Divide the Question**.",
    youSay: "I move to divide the question into...",
    explanation: "Requires a second, is not debatable, but is amendable. Requires a majority vote. The parts must be able to stand as independent resolutions.",
    motionName: "Divide Motion"
  },
  {
    id: "doubt_voice_vote",
    title: "I doubt the voice vote result and want a standing count",
    situation: "The Chair announced that the 'ayes' have it, but it sounded very close to you and you want an accurate visual count.",
    action: "Call for a **Division of the Assembly**.",
    youSay: "Division!",
    explanation: "Can interrupt a speaker. Must be called immediately after the vote is announced and before new business begins. No second or vote is required; the Chair is obligated to retake the vote standing.",
    motionName: "Division of the Assembly"
  },
  {
    id: "ask_procedural_question",
    title: "I have a question about how to proceed under the rules",
    situation: "You are unsure how to write a motion, how to object to something, or what the current parliamentary situation is.",
    action: "Make a **Parliamentary Inquiry**.",
    youSay: "Parliamentary inquiry.",
    explanation: "Can interrupt a speaker if urgent. Does not require a second, is not debatable or amendable, and requires no vote. The Chair will answer your question.",
    motionName: "Parliamentary Inquiry"
  },
  {
    id: "ask_factual_question",
    title: "I need to ask a factual question about the business",
    situation: "You need clarification on a fact or detail of the pending motion (e.g. 'How much money is left in that budget?').",
    action: "Make a **Request for Information**.",
    youSay: "Request for information.",
    explanation: "Can interrupt a speaker if urgent. Does not require a second, is not debatable or amendable, and requires no vote. The question is directed to the Chair.",
    motionName: "Request for Information"
  },
  {
    id: "resume_tabled_business",
    title: "I want to bring back a motion that we laid on the table earlier",
    situation: "The urgent business is finished, and you want to resume discussing the motion that was temporarily laid aside.",
    action: "Move to **Take from the Table**.",
    youSay: "I move to take from the table [motion name].",
    explanation: "Can only be done when no other business is pending. Requires a second, is not debatable or amendable, and requires a majority vote.",
    motionName: "Take from the Table"
  },
  {
    id: "change_past_action",
    title: "I want to cancel or change a decision we made in a past meeting",
    situation: "The group previously voted to approve a policy, but you now want to cancel it (rescind) or change it (amend).",
    action: "Move to **Rescind or Amend Something Previously Adopted**.",
    youSay: "I move to rescind the motion regarding... / I move to amend the motion regarding...",
    explanation: "Requires a second, is debatable and amendable. Requires either: (a) a 2/3 vote, (b) a majority vote if notice was given in advance, or (c) a majority of the entire membership.",
    motionName: "Rescind / Amend Something Previously Adopted"
  },
  {
    id: "revisit_recent_vote",
    title: "I want to re-discuss and re-vote on a motion from earlier today",
    situation: "You realize the group made a mistake on a vote taken earlier in the same meeting, and you want to reconsider the decision.",
    action: "Move to **Reconsider**.",
    youSay: "I move to reconsider the vote on [motion].",
    explanation: "Must be made by a member who voted on the winning side of the original vote. Must be made during the same meeting. Requires a second. Is debatable if the original motion was debatable. Requires a majority vote.",
    motionName: "Reconsider"
  }
];
