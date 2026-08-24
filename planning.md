# Learn English for Vietnamese — Product Plan

## 1. Goal

Turn the existing graded-reader + flashcard concept into a simple, motivating English learning app for three Vietnamese teenagers:

- 17F
- 14F
- 11M

The system should be beginner-friendly, low-cost, and easy to run locally or on a simple hosting setup. The core idea remains strong: short reading passages, click-to-learn vocabulary, and spaced repetition review.

This repo currently follows a Mandarin-oriented structure. The fork should be repurposed as a Vietnamese-first English learning app, with content and UX shaped for A1–A2 students and very clear beginner support.

---

## 2. Why this concept still makes sense

The original app is built around a very effective teaching pattern:

- read small texts at your level
- tap words for meaning
- review new words with spaced repetition
- build vocabulary through context instead of isolated memorization

That is particularly useful for Vietnamese learners because:

- English is learned mostly through reading and sentence pattern exposure
- beginners need repetition in context, not just word lists
- Vietnamese learners often struggle with grammar, collocations, and pronunciation in English
- short texts make difficult material feel achievable and less intimidating

This model fits English learning well when it is adapted from a Chinese learner app into a beginner English app.

---

## 3. Core product idea

A personal English learning app with three layers:

1. Graded reading
   - short, easy articles in everyday English
   - topics relevant to teenagers: school, family, food, weather, hobbies, health, sports, shopping

2. Vocabulary learning
   - click on important words
   - show English definition, Vietnamese meaning, example sentence
   - highlight common collocations and sentence patterns

3. Spaced repetition review
   - flashcards built from the reading content
   - review due cards using FSRS or a simple beginner version
   - learner sees words again in context, not as random standalone items

---

## 4. Target learners

### Audience profile

- Vietnamese teenagers
- beginner to lower intermediate English learners
- comfortable with mobile/desktop web app access
- likely learning for school, daily communication, or self-confidence

### Learner differences

These three learners are not identical, so the app should support different levels without becoming complicated:

- 17F: likely wants more realistic daily English, school routines, speaking confidence, and vocabulary for daily life
- 14F: likely responds well to visual, social, and lifestyle content; short stories and emotion-based topics may work well
- 11M: likely needs simpler sentences, high-frequency words, gamified review, and high-interest content like sports, animals, games, daily routine

The app should therefore support a simple level system such as:

- Level 1: A1 basics
- Level 2: A1+/A2 basic conversation
- Level 3: A2 everyday reading

---

## 5. Recommended features for v1

### A. Beginner-friendly reading experience

- article list by topic and level
- short passages with 1–3 paragraphs
- clear text layout and minimal clutter
- easy toggles like “show translation” or “show vocabulary help”
- topics chosen for relevance and emotional interest

Examples:

- My family
- My school day
- Food and drinks
- Weather and seasons
- Health and body
- Sports and hobbies
- Shopping and money
- Social life and friendships

### B. Vocabulary cards from reading

- every article creates a set of flashcards
- each card contains:
  - English word/phrase
  - Vietnamese translation
  - example sentence
  - pronunciation help (audio if available)
  - simple grammar note

This is much stronger than a plain word list because the learner sees the word in context.

### C. Spaced repetition engine

- keep the existing FSRS concept
- show due cards only
- use simple rating buttons such as Again, Hard, Good, Easy
- maintain progress per learner

This is a strong foundation and should remain central.

### D. Contrastive language support for Vietnamese speakers

This is the biggest differentiator. The app should not just translate words; it should explain common learner traps:

- English word order vs Vietnamese word order
- articles a/an/the confusion
- singular/plural confusion
- verb tense mistakes
- prepositions (in, on, at, to, for)
- common false friends and misleading translations
- “be” vs “have” usage
- simple question patterns

A good card or article note can say:

- English: I am going to school.
- Vietnamese: Tôi đang đi học.
- Point: English often needs a preposition in/on/at; Vietnamese may not use the same structure.

### E. Audio and pronunciation support

For English, audio matters a lot more than it did for the original Chinese app.

Good additions:

- native or clear English pronunciation for vocabulary and sentences
- slow playback for beginner phrases
- optional repeat button on each sentence
- practice with common question patterns

Even simple audio support would significantly improve learning quality.

### F. Topic-based learning paths

The app should present content as learning paths, not random articles.

Example path:

- Unit 1: Hello and introductions
- Unit 2: Family and home
- Unit 3: School and daily routine
- Unit 4: Food and buying things
- Unit 5: Health and feelings
- Unit 6: Weather, hobbies, and free time

This gives the learners a sense of progression and helps them feel they are building a real English system.

---

## 6. Gaps in the current repo for this use case

The current repo is a strong foundation, but several parts are still Mandarin-specific or too generic for Vietnamese beginner English learners.

### 1. Language-specific assumptions

Current names, labels, and content are Chinese-focused:

- Learn Mandarin
- pinyin-based reading
- Chinese article structure
- Chinese vocabulary assumptions

These must be renamed and reworked for English.

### 2. No Vietnamese-first explanations

The app needs explanations in Vietnamese, not just English-only or Chinese-style translation.

A beginner English learner needs:

- translation into Vietnamese
- sentence-level meaning
- common usage notes
- where grammar differs from Vietnamese

### 3. No beginner pronunciation workflow

The existing app is oriented around text and pinyin. For English, pronunciation matters much more. Thai-style or Vietnamese-language phonetic support is different from Chinese pinyin and needs a tailored approach.

### 4. Content level is too general

The current concept is probably closer to “graded reading” than “beginner English classroom”. For teenage Vietnamese learners, the content needs:

- extremely common words first
- short sentence lengths
- high-interest topics
- less abstract vocabulary
- very strong support for grammar patterns

### 5. No explicit learner profiles

The app should support multiple learners with different vocabulary levels and review progress. A single universal learner profile is not enough.

### 6. Limited educational scaffolding

This is not only a flashcard app. It should also include:

- vocabulary in context
- grammar cues
- example sentences
- simple pattern drills
- reading comprehension checks

### 7. More obvious gamification may be needed

For the 11M learner especially, the app should feel light, motivating, and progress-driven.

---

## 7. Can this make sense for English learners with a Vietnamese background?

### Short answer: yes, absolutely.

This concept is a very good fit for Vietnamese beginner English learners when it is adapted correctly.

### Why it works

- Vietnamese and English share many basic concepts but not the same grammar structure
- learners benefit from seeing words inside sentences instead of memorizing isolated lists
- spaced repetition is one of the strongest methods for vocabulary retention
- graded reading reduces overwhelm and builds confidence
- the app can make learning feel personal and low-pressure

### Where the challenge is

The main challenge is not the app structure. The challenge is the curriculum design.

A Vietnamese learner often struggles with:

- articles: a/an/the
- plural forms
- prepositions
- verb tense consistency
- word order in questions
- pronunciation of English vowels and consonants
- listening without a clear phonetic anchor

So the app should not just be “translate the text”. It must be built around these known difficulty patterns.

### Best fit

This app makes the most sense for:

- A1 to A2 learners
- learners who need confidence-building reading and vocabulary recall
- teenagers who prefer short, relevant lessons over heavy grammar instruction
- self-directed study with low overhead and no subscription cost

---

## 8. Proposed product direction

### Product positioning

“English reading + flashcards for Vietnamese beginner learners”

### Value proposition

- learn English through everyday topics
- read short texts at the right level
- review words with a memory system that actually sticks
- use Vietnamese explanations to reduce confusion
- build confidence one short lesson at a time

---

## 9. Recommended roadmap

### Phase 1: Rebrand and simplify

- rename the project to Learn English for Vietnamese
- remove Mandarin-specific labels and references
- create a beginner-friendly default home screen
- set up article topics for English learners

### Phase 2: Build the English content layer

- create a small library of early articles
- topics: family, school, food, routines, weather, hobbies, medicine, shopping
- add Vietnamese explanations and example sentences
- include simple vocabulary lists with pronunciation cues

### Phase 3: Review and card generation

- generate flashcards from each article
- include word, meaning, sentence, and pattern note
- connect article words to spaced review

### Phase 4: Add pronunciation and learning aids

- audio for sentences and vocabulary
- slow playback
- simple grammar note cards
- common mistake warnings

### Phase 5: Personalization and progression

- per-learner profiles
- level progression
- mastery tracking
- due counts and daily streaks

### Phase 6: Family/teacher use

- create easier starter content for the youngest learner
- let the parent or teacher curate topics
- maintain a shared vocab set that grows over time

---

## 10. Suggested first content themes

For this specific group, the first content should be very practical and age-relevant:

- family and home
- school and classes
- foods and drink
- daily routines
- weather and clothes
- body and health
- hobbies and free time
- shopping and money
- feelings and friendships

This is better than abstract or advanced topics because the learners will consistently see useful patterns and vocabulary.

---

## 11. Final recommendation

The repo has a solid foundation and the concept is good. The biggest win is not a total rewrite; it is a careful adaptation:

- keep the reading + spaced repetition engine
- replace Mandarin assumptions with English beginner pedagogy
- add Vietnamese explanations and grammar cues
- prioritize simple, useful, highly relevant content for teenagers

This can absolutely become a useful and motivating English app for Vietnamese learners, especially if the content is designed to match A1–A2 language levels and the learners’ daily realities.

The project should be framed as a personal English-learning app for young Vietnamese learners, not as a direct continuation of the Mandarin version. It is a strong concept, but it needs a beginner-English curriculum layer to truly work well.
