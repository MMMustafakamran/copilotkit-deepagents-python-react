/**
 * Group C page takes (shared state, HITL) of docs.copilotkit.ai/deepagents.
 * Pages not listed here run the standard prompt-and-reply take (or a helper from ./deepagents.actions).
 */
import { type Page } from 'playwright';
import { type PageActionHandler } from '../core/types';
import { getAssistantMessageCount, sendPrompt, waitForAgentResponseCompletion } from '../core/actions';
import { sleep } from '../core/overlays/cursor';
import { glideClick } from '../core/glide-click';
import { checkpoint, mark, probeText } from '../core/timeline';
import { SELECTORS } from '../config/selectors.config';
import { runDocumentStreamAction, runRenderingInAppAction } from './deepagents.actions';
import { stateRenderingTake } from './group-b.actions';

const lastReply = (page: Page) => () => probeText(page.locator(SELECTORS.assistantMessage).last());

/**
 * Prompt, wait for a button the agent's run puts on screen (an approval button), click it the way a
 * person would, then wait for the agent's follow-up reply.
 */
function promptThenClick(button: RegExp, what: string, timeoutMs = 180_000): PageActionHandler {
  return async (page, config, _root, ctx) => {
    await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
    mark('action');
    const target = page.getByRole('button', { name: button }).first();
    const shown = await target.waitFor({ state: 'visible', timeout: timeoutMs }).then(() => true).catch(() => false);
    void checkpoint('ui', `${what} visible`, () => probeText(target));
    if (!shown) {
      ctx.fail(`The ${what} never appeared after the prompt.`);
      return;
    }
    await sleep(2500);
    const before = await getAssistantMessageCount(page);
    mark('click', what);
    await glideClick(page, target);
    const ok = await waitForAgentResponseCompletion(page, 2500, before).then(() => true).catch(() => false);
    void checkpoint('reply', `agent reply after clicking the ${what}`, lastReply(page));
    if (!ok) ctx.fail(`No agent reply after clicking the ${what}.`);
    await sleep(2500);
  };
}

/**
 * useInterrupt / HITL overview: the agent's middleware interrupts before the first model call and asks
 * for a name; the page's form ("Enter your response" + Submit) resolves it, the agent then answers.
 */
const nameInterruptTake: PageActionHandler = async (page, config, _root, ctx) => {
  await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  mark('action');
  const field = page.getByPlaceholder('Enter your response').first();
  const shown = await field.waitFor({ state: 'visible', timeout: 180_000 }).then(() => true).catch(() => false);
  void checkpoint('ui', 'interrupt form visible', () => probeText(page.getByText(/what would you like to call me/i).first()));
  if (!shown) { ctx.fail('The interrupt form never appeared after the prompt.'); return; }
  await sleep(2000);
  await glideClick(page, field);
  await page.keyboard.type('Nova', { delay: 90 });
  await sleep(800);
  const before = await getAssistantMessageCount(page);
  mark('click', 'Submit');
  await glideClick(page, page.getByRole('button', { name: 'Submit' }).first());
  const ok = await waitForAgentResponseCompletion(page, 2500, before).then(() => true).catch(() => false);
  void checkpoint('reply', 'agent reply after the interrupt is resolved', lastReply(page));
  if (!ok) ctx.fail('No agent reply after submitting the interrupt form.');
  await sleep(2500);
};

/** Headless interrupts: click "Book call", pick a slot from the panel, wait for "Book call" to come back. */
const headlessPanelTake: PageActionHandler = async (page, _config, _root, ctx) => {
  const book = page.getByRole('button', { name: 'Book call' }).first();
  await book.waitFor({ state: 'visible', timeout: 60000 });
  await sleep(2000);
  mark('click', 'Book call');
  await glideClick(page, book);
  const slot = page.getByRole('button', { name: 'Tue 3 PM' }).first();
  const shown = await slot.waitFor({ state: 'visible', timeout: 180_000 }).then(() => true).catch(() => false);
  void checkpoint('ui', 'slot buttons replace the Book call button', () => probeText(page.getByText(/Pick a slot/).first()));
  if (!shown) { ctx.fail('The slot buttons never appeared after "Book call".'); return; }
  await sleep(2500);
  mark('click', 'Tue 3 PM');
  await glideClick(page, slot);
  const back = await book.waitFor({ state: 'visible', timeout: 180_000 }).then(() => true).catch(() => false);
  void checkpoint('ui', '"Book call" comes back after the run resumes', async () => (back ? 'Book call' : null));
  if (!back) ctx.fail('The run never finished after picking a slot ("Book call" did not come back).');
  await sleep(2500);
};

export const GROUP_C_ACTIONS: Record<string, PageActionHandler> = {
  'shared-state': stateRenderingTake, // toggle language (spanish) in the UI, then ask
  'rendering-in-app': runRenderingInAppAction, // harness copy with agent="sample_agent"
  'state-streaming': runDocumentStreamAction, // the searches list fills the left pane, not the chat
  'human-in-the-loop': nameInterruptTake,
  'use-interrupt': nameInterruptTake,
  'headless-interrupts': headlessPanelTake,
  'governed-actions': promptThenClick(/^Approve and run$/, '"Approve and run" button'),
};
