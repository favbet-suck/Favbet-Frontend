import { HTMLSnippet } from '@namespace/snippets';

const TermsLink = (props) => {
  const { formProps } = props;
  const { snippetId } = formProps;

  return snippetId && <HTMLSnippet snippetId={snippetId} />;
};

export default TermsLink;
