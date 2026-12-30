import {strict as assert} from 'node:assert';
import Handlebars from 'handlebars';
import {makeTemplate} from '../../lib/handlebars.js';
import {statusMarks} from '../../lib/statusMarks.js';

describe('matrix skip reasons', function() {
  const render = Handlebars.compile('{{getStatusMark state}}');

  before(function() {
    makeTemplate({respecConfig: {}});
  });

  for(const skipReason of ['notImplemented', 'timeout', 'accessDenied']) {
    it(`should use the ${skipReason} mark for a skipped test`, function() {
      const result = {state: 'pending', cell: {skipReason}};
      assert.equal(render(result), statusMarks[skipReason]);
      assert.equal(result.state, 'pending');
    });
  }

  it('should keep the pending mark for absent or invalid reasons', function() {
    assert.equal(render({state: 'pending'}), statusMarks.pending);
    for(const skipReason of ['other', 'passed', 'failed']) {
      assert.equal(render({state: 'pending', cell: {skipReason}}),
        statusMarks.pending);
    }
  });

  it('should preserve actual test outcomes', function() {
    for(const state of ['passed', 'failed']) {
      assert.equal(render({state, cell: {skipReason: 'timeout'}}),
        statusMarks[state]);
    }
  });
});
