export function getRecommendedPathways(answers, allPathways) {
  const scores = {};
  allPathways.forEach((p) => {
    scores[p.id] = 0;
  });

  // Goal weighting
  if (answers.goal === 'stay-us') {
    scores['cap-exempt-h1b'] += 4;
    scores['day-1-cpt'] += 4;
    scores['o1a-visa'] += 3;
    scores['eb2-niw'] += 3;
    scores['l1-boomerang'] += 2;
    scores['treaty-visas'] += 2;
  } else if (answers.goal === 'fast-pr') {
    scores['ca-express-entry'] += 5;
    scores['au-skilled'] += 5;
    scores['nz-green-list'] += 4;
    scores['uk-global-talent'] += 4;
    scores['eb2-niw'] += 2;
  } else {
    scores['uk-global-talent'] += 4;
    scores['ca-gts-pnp'] += 4;
    scores['l1-boomerang'] += 4;
    scores['o1a-visa'] += 3;
    scores['eu-germany-ireland'] += 3;
  }

  // Current Status weighting
  if (answers.status === 'f1-opt') {
    scores['day-1-cpt'] += 4;
    scores['cap-exempt-h1b'] += 3;
    scores['uk-hpi-skilled'] += 3;
    scores['ca-express-entry'] += 2;
  } else if (answers.status === 'h1b-layoff') {
    scores['cap-exempt-h1b'] += 4;
    scores['o1a-visa'] += 4;
    scores['ca-gts-pnp'] += 4;
    scores['uk-global-talent'] += 3;
  } else if (answers.status === 'outside-us') {
    scores['ca-express-entry'] += 4;
    scores['au-skilled'] += 4;
    scores['l1-boomerang'] += 3;
    scores['eu-germany-ireland'] += 3;
  } else if (answers.status === 'treaty-citizen') {
    scores['treaty-visas'] += 8;
  }

  // Experience & Education weighting
  if (answers.experience === '5plus' || answers.education === 'phd') {
    scores['o1a-visa'] += 4;
    scores['eb2-niw'] += 4;
    scores['uk-global-talent'] += 4;
  } else if (answers.experience === '0-1') {
    scores['day-1-cpt'] += 3;
    scores['uk-hpi-skilled'] += 4;
    scores['ca-express-entry'] += 2;
  } else {
    scores['ca-express-entry'] += 3;
    scores['au-482-sid'] += 3;
    scores['nz-green-list'] += 3;
  }

  return [...allPathways]
    .sort((a, b) => scores[b.id] - scores[a.id])
    .slice(0, 4);
}