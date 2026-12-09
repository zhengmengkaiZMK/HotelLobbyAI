import { getHappyWanReferenceModel } from '@/shared/lib/ai-models';
import { respData, respErr } from '@/shared/lib/resp';
import { getAllConfigs } from '@/shared/models/config';
import { getHappyWanReferenceSeconds } from '@/shared/services/happy-wan-reference';

export async function POST(request: Request) {
  try {
    const { family, videoUrl } = await request.json();
    const configs = await getAllConfigs(true);
    if (!getHappyWanReferenceModel(configs)) return respErr('Happy-Wan is disabled');
    const seconds = await getHappyWanReferenceSeconds(configs, family, videoUrl);
    return respData({ seconds });
  } catch {
    return respErr('Unable to measure the selected reference video');
  }
}
