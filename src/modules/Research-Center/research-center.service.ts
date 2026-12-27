// Research Center - Trending Topic Discovery and Source Collection
// Manages topic discovery, source identification, fact verification, and claim ledger

import { ResearchSource, ResearchNotes, ClaimVerification } from '../types';

export interface ResearchTopic {
  id: string;
  title: string;
  description: string;
  domain: string;
  credibility: 'high' | 'medium' | 'low' | 'unknown';
  publishedAt: Date;
  verified: boolean;
  claimLedger: ClaimVerification[];
}

export interface ResearchCenter {
  searchTopic(query: string, domain?: string): Promise<ResearchTopic>;
  addSource(source: ResearchSource): ResearchSource;
  verifyClaim(claim: string, sources: ResearchSource[]): ClaimVerification;
  getResearchNotes(topicId: string): ResearchNotes | null;
  getClaimLedger(topicId: string): ClaimVerification[];
}

export class ResearchCenterService implements ResearchCenter {
  private topics: Map<string, ResearchTopic> = new Map();
  private sourceHistory: ResearchSource[] = [];
  private readonly MAX_HISTORY = 50;

  async searchTopic(query: string, domain?: string): Promise<ResearchTopic> {
    // Clean the query
    const cleanQuery = query.trim().toLowerCase();

    // Determine domain if not provided
    const topicDomain = domain || this.determineDomain(cleanQuery);

    // Create a new topic entry
    const topicId = `topic_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const topic: ResearchTopic = {
      id: topicId,
      title: cleanQuery,
      description: `Research topic: ${cleanQuery}`,
      domain: topicDomain,
      credibility: 'medium',
      publishedAt: new Date(),
      verified: false,
      claimLedger: [],
    };

    this.topics.set(topicId, topic);
    this.recordSearchHistory(query);

    return topic;
  }

  private determineDomain(query: string): string {
    const lower = query.toLowerCase();
    if (lower.includes('chess')) return 'chess';
    if (lower.includes('documentary') || lower.includes('news')) return 'news';
    if (lower.includes('educational') || lower.includes('tutorial')) return 'educational';
    if (lower.includes('short') || lower.includes('tiktok')) return 'short-form';
    return 'general';
  }

  addSource(source: ResearchSource): ResearchSource {
    this.sourceHistory.push(source);
    if (this.sourceHistory.length > this.MAX_HISTORY) {
      this.sourceHistory.shift();
    }
    return source;
  }

  verifyClaim(claim: string, sources: ResearchSource[]): ClaimVerification {
    const supporting: ResearchSource[] = [];
    const contradicting: ResearchSource[] = [];

    sources.forEach(source => {
      if (source.credibility === 'high') {
        supporting.push(source);
      } else if (source.credibility === 'medium') {
        supporting.push(source);
        contradicting.push(source);
      } else {
        contradicting.push(source);
      }
    });

    let status: 'verified' | 'disputed' | 'unverified' | 'false' = 'unverified';
    if (supporting.length > 0 && contradicting.length === 0) {
      status = 'verified';
    } else if (supporting.length > 0 && contradicting.length > 0) {
      status = 'disputed';
    } else if (supporting.length === 0 && contradicting.length > 0) {
      status = 'false';
    }

    return {
      claim,
      status,
      evidence: `${supporting.length} supporting sources, ${contradicting.length} contradicting sources`,
      sourceId: supporting.length > 0 ? supporting[0].id : contradicting.length > 0 ? contradicting[0].id : '',
    };
  }

  getResearchNotes(topicId: string): ResearchTopic | null {
    return this.topics.get(topicId) || null;
  }

  getClaimLedger(topicId: string): ClaimVerification[] {
    return this.topics.get(topicId)?.claimLedger || [];
  }

  private recordSearchHistory(query: string): void {
    // In a full implementation, would persist search history
    // For now, just track the query pattern
  }
}
