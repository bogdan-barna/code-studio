import SiteHeader from './components/SiteHeader.js';
import AuthColumn from './components/AuthColumn.js';
import StagePanel from './components/StagePanel.js';

export default {
  name: 'App',
  components: { SiteHeader, AuthColumn, StagePanel },
  template: `
<SiteHeader />
<main class="page">
  <AuthColumn />
  <StagePanel />
</main>
  `
};
