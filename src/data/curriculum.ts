import { TopicData, TopicId } from '../types';
import { TOPICS_PART_1 } from './topicsPart1';
import { TOPICS_PART_2 } from './topicsPart2';

export const TOPICS: TopicData[] = [...TOPICS_PART_1, ...TOPICS_PART_2];

export function getTopicById(id: TopicId): TopicData {
  return TOPICS.find((t) => t.id === id) ?? TOPICS[0];
}
