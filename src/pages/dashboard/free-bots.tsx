import React from 'react';
import './free-bots.scss';

type Props = { handleTabChange: (tab: number) => void };

const BOTS = [{
    id: 'luxen-expert-speed-bot',
    name: 'LUXEN EXPERT SPEED BOT',
    category: 'DIGIT UNDER',
    description: 'Deriv Digit Under strategy with configurable stake variables, loss recovery logic and a profit target.',
    market: 'Volatility 10',
    contract: 'Digit Under',
    duration: '1 tick',
    file: '/free-bots/luxen-expert-speed-bot.xml',
}];

const FreeBots = ({ handleTabChange }: Props) => {
    const [search, setSearch] = React.useState('');
    const [loading, setLoading] = React.useState('');
    const [error, setError] = React.useState('');

    const loadBot = async (bot: typeof BOTS[number]) => {
        setError('');
        setLoading(bot.id);
        try {
            const response = await fetch(bot.file);
            if (!response.ok) throw new Error('Could not retrieve the bot XML file.');
            const xmlText = await response.text();
            handleTabChange(1);
            let attempts = 0;
            while (!window.Blockly?.derivWorkspace && attempts < 60) {
                await new Promise(resolve => window.setTimeout(resolve, 150));
                attempts += 1;
            }
            const workspace = window.Blockly?.derivWorkspace;
            if (!workspace) throw new Error('Bot Builder did not finish loading. Open Bot Builder and try again.');
            await workspace.asyncClear();
            window.Blockly.Xml.domToWorkspace(window.Blockly.utils.xml.textToDom(xmlText), workspace);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Unable to load this bot.');
        } finally {
            setLoading('');
        }
    };

    const visible = BOTS.filter(bot =>
        [bot.name, bot.category, bot.description, bot.market].join(' ').toLowerCase().includes(search.toLowerCase())
    );

    return <section className='nexula-free-bots' aria-labelledby='nexula-free-bots-title'>
        <div className='nexula-free-bots__heading'>
            <div>
                <span className='nexula-free-bots__eyebrow'>NEXULA BOT LIBRARY</span>
                <h2 id='nexula-free-bots-title'>Free Bots</h2>
                <p>Explore ready-made strategies and load them into your Deriv Bot Builder.</p>
            </div>
            <label className='nexula-free-bots__search'>
                <span aria-hidden='true'>⌕</span>
                <input aria-label='Search free bots' value={search} onChange={e => setSearch(e.target.value)} placeholder='Search bots...' />
            </label>
        </div>
        <div className='nexula-free-bots__filters'>
            <span className='is-active'>♧ Free Bots</span><span>◈ Digit Strategies</span><span>⚡ Blockly Bots</span>
        </div>
        {error && <div className='nexula-free-bots__error' role='alert'>{error}</div>}
        <div className='nexula-free-bots__grid'>
            {visible.map(bot => <article className='nexula-free-bots__card' key={bot.id}>
                <div className='nexula-free-bots__badges'><span>{bot.category}</span><strong>✦ FREE</strong></div>
                <div className='nexula-free-bots__art' aria-hidden='true'>N</div>
                <div className='nexula-free-bots__body'>
                    <small>DERIV BLOCKLY STRATEGY</small>
                    <h3>{bot.name}</h3>
                    <p>{bot.description}</p>
                    <dl>
                        <div><dt>Market</dt><dd>{bot.market}</dd></div>
                        <div><dt>Contract</dt><dd>{bot.contract}</dd></div>
                        <div><dt>Duration</dt><dd>{bot.duration}</dd></div>
                    </dl>
                    <button type='button' disabled={!!loading} onClick={() => void loadBot(bot)}>
                        {loading === bot.id ? 'Loading bot…' : '➤  Load Free Bot'}
                    </button>
                </div>
            </article>)}
            {!visible.length && <p className='nexula-free-bots__empty'>No free bots match your search.</p>}
        </div>
        <p className='nexula-free-bots__disclaimer'>Review each strategy before running it. Test on a demo account first. Trading involves risk.</p>
    </section>;
};

export default FreeBots;
