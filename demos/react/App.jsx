import React, { useState } from 'react';
import { Ribbon, RibbonTab, RibbonSection, RibbonButton, RibbonBackstage, BackstageButton } from '../../src/react/index.js';

export function App() {
  const [theme, setTheme] = useState('blue');
  const [actionsEnabled, setActionsEnabled] = useState(false);
  const [lastEvent, setLastEvent] = useState('none');

  const handleButtonClick = (id) => {
    setLastEvent(`button-click (${id})`);
  };

  return (
    <div
      style={{
        paddingTop: '151px',
        minHeight: '100vh',
        background: theme === 'red' ? '#c7c7c7' : '#c9cdd2',
        fontFamily: '"Segoe UI", Verdana, Tahoma, Helvetica, sans-serif',
        boxSizing: 'border-box',
      }}
    >
      <Ribbon title="Ribbon App Test (React)" theme={theme} onTabChange={(tabId) => setLastEvent(`tab-change (${tabId})`)}>
        <RibbonBackstage
          id="file-tab"
          title="File"
          sidebar={
            <>
              <BackstageButton
                title="Open"
                description="Open a document from your computer"
                icon="/demos/icons/normal/open-page.png"
                onClick={() => handleButtonClick('backstage-open')}
              />
              <BackstageButton
                title="Save"
                description="Save your document to your computer"
                icon="/demos/icons/normal/save-page.png"
                onClick={() => handleButtonClick('backstage-save')}
              />
            </>
          }
        >
          <h3 style={{ marginTop: 0 }}>This is the Backstage.</h3>
          <p>Document properties, recent files, or export actions go here.</p>
        </RibbonBackstage>

        <RibbonTab id="format-tab" title="Format">
          <RibbonSection title="Tables">
            <RibbonButton
              id="add-table-btn"
              title={
                <>
                  Add
                  <br />
                  Table
                </>
              }
              icon="/demos/icons/normal/new-table.png"
              hotIcon="/demos/icons/hot/new-table.png"
              disabledIcon="/demos/icons/disabled/new-table.png"
              screenTip="This button will add a table to your document."
              onClick={() => handleButtonClick('add-table-btn')}
            />
            <RibbonButton
              id="open-table-btn"
              title={
                <>
                  Open
                  <br />
                  Table
                </>
              }
              icon="/demos/icons/normal/open-table.png"
              hotIcon="/demos/icons/hot/open-table.png"
              disabledIcon="/demos/icons/disabled/open-table.png"
              screenTip="This button will open a table and add it to your document."
              onClick={() => handleButtonClick('open-table-btn')}
            />
            <RibbonButton
              id="del-table-btn"
              title={
                <>
                  Remove
                  <br />
                  Table
                </>
              }
              icon="/demos/icons/normal/delete-table.png"
              hotIcon="/demos/icons/hot/delete-table.png"
              disabledIcon="/demos/icons/disabled/delete-table.png"
              disabled={!actionsEnabled}
              screenTip="This button will remove the selected table from your document."
              onClick={() => handleButtonClick('del-table-btn')}
            />
          </RibbonSection>

          <RibbonSection title="Pages">
            <RibbonButton
              id="add-page-btn"
              title={
                <>
                  Add
                  <br />
                  Page
                </>
              }
              icon="/demos/icons/normal/new-page.png"
              hotIcon="/demos/icons/hot/new-page.png"
              disabledIcon="/demos/icons/disabled/new-page.png"
              screenTip="This button will add a page to your document."
              onClick={() => handleButtonClick('add-page-btn')}
            />
            <RibbonButton
              id="open-page-btn"
              title={
                <>
                  Open
                  <br />
                  Page
                </>
              }
              icon="/demos/icons/normal/open-page.png"
              hotIcon="/demos/icons/hot/open-page.png"
              disabledIcon="/demos/icons/disabled/open-page.png"
              screenTip="This button will open a page and add it to your document."
              onClick={() => handleButtonClick('open-page-btn')}
            />
            <RibbonButton
              id="del-page-btn"
              title={
                <>
                  Remove
                  <br />
                  Page
                </>
              }
              icon="/demos/icons/normal/delete-page.png"
              hotIcon="/demos/icons/hot/delete-page.png"
              disabledIcon="/demos/icons/disabled/delete-page.png"
              disabled={!actionsEnabled}
              screenTip="This button will remove the selected page from your document."
              onClick={() => handleButtonClick('del-page-btn')}
            />
          </RibbonSection>

          <RibbonSection title="Actions">
            <RibbonButton
              id="run-btn"
              size="small"
              title="Run"
              icon="/demos/icons/normal/run.png"
              hotIcon="/demos/icons/hot/run.png"
              disabledIcon="/demos/icons/disabled/run.png"
              screenTip="This button will run the program."
              onClick={() => handleButtonClick('run-btn')}
            />
            <RibbonButton
              id="repeat-btn"
              size="small"
              title="Repeat"
              icon="/demos/icons/normal/repeat.png"
              hotIcon="/demos/icons/hot/repeat.png"
              disabledIcon="/demos/icons/disabled/repeat.png"
              screenTip="This button will repeat something."
              onClick={() => handleButtonClick('repeat-btn')}
            />
            <RibbonButton
              id="save-btn"
              size="small"
              title="Save"
              icon="/demos/icons/normal/save.png"
              hotIcon="/demos/icons/hot/save.png"
              disabledIcon="/demos/icons/disabled/save.png"
              disabled={!actionsEnabled}
              screenTip="This button will save your document."
              onClick={() => handleButtonClick('save-btn')}
            />
          </RibbonSection>
        </RibbonTab>

        <RibbonTab id="next-tab" title="Options">
          <RibbonSection title="More Stuff">
            <RibbonButton
              id="other-btn-1"
              title={
                <>
                  Other
                  <br />
                  Feature
                </>
              }
              icon="/demos/icons/normal/bullet-orange.png"
              screenTip="This button will do something else."
              onClick={() => handleButtonClick('other-btn-1')}
            />
            <RibbonButton
              id="other-btn-2"
              title={
                <>
                  Remove
                  <br />
                  Table
                </>
              }
              icon="/demos/icons/normal/delete-table.png"
              disabled={!actionsEnabled}
              screenTip="This button will remove the selected table from your document."
              onClick={() => handleButtonClick('other-btn-2')}
            />
          </RibbonSection>
        </RibbonTab>
      </Ribbon>

      <div
        style={{
          border: '1px solid #a5acb5',
          margin: '20px',
          padding: '15px',
          background: '#fff',
          boxShadow: '#000000 0 0 10px',
        }}
      >
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut adipiscing elementum massa, et mollis dolor semper sed. Donec et tortor nisi, sed pharetra elit. Praesent
          semper ullamcorper pharetra. Maecenas pulvinar commodo lobortis. Vestibulum at ipsum sed leo fermentum hendrerit. Suspendisse dictum nisi a velit cursus suscipit. Nullam
          et nibh ligula.
        </p>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', margin: '12px 0' }}>
          <button type="button" onClick={() => setActionsEnabled((v) => !v)}>
            {actionsEnabled ? 'Disable some actions' : 'Enable all actions'}
          </button>
          <label>
            Theme:{' '}
            <select value={theme} onChange={(e) => setTheme(e.target.value)}>
              <option value="blue">Word (Blue)</option>
              <option value="green">Excel (Green)</option>
              <option value="orange">PowerPoint (Orange)</option>
              <option value="gold">Outlook 2010 (Gold)</option>
              <option value="purple">OneNote (Purple)</option>
              <option value="teal">Publisher (Teal)</option>
              <option value="magenta">Access (Magenta)</option>
              <option value="red">Classic Red</option>
            </select>
          </label>
          <button
            type="button"
            onClick={() => {
              window.location.href = '/demos/web-component.html';
            }}
          >
            Web Component Demo
          </button>
        </div>

        <p>
          Mauris venenatis gravida neque at lacinia. Etiam quis ligula non sem feugiat gravida. Curabitur sit amet eros nisl, quis dictum arcu. Vivamus ut orci orci. Pellentesque
          id nisi lobortis leo ornare molestie nec non arcu. Duis eget turpis nec arcu facilisis tincidunt. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere
          cubilia Curae; Duis enim erat, pulvinar id dictum sed, eleifend eu turpis.
        </p>

        <div style={{ marginTop: '12px', padding: '8px 10px', background: '#f5f7fa', border: '1px solid #d0d5dd', fontSize: '13px' }}>Last event: {lastEvent}</div>
      </div>
    </div>
  );
}
