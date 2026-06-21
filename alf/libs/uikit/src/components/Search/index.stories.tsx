import { FC, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { AText } from '../AText';
import { Box } from '../Box';
import { Empty } from './components/Empty';
import { List } from './components/List';
import { Search } from './index';
import {
  getFilteredItems,
  searchItems,
  searchItemsWithIcons
} from './index.config';

const meta: Meta<typeof Search> = {
  title: 'Design System 2.0 / Search',
  component: Search,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof Search>;

interface Item {
  title: string;
  description?: string;
  iconUrl?: string;
}
interface ResultItem {
  title: string;
  items: Item[];
}

interface ResultProps {
  results: ResultItem[];
  isActive?: boolean;
  query: string;
  onSelect?: (item: Item) => void;
  label?: string;
}

const Result: FC<ResultProps> = ({
  results,
  isActive = false,
  query,
  onSelect = () => {},
  label
}) => {
  const resultsLength = results.reduce(
    (acc, { items = [] }) => acc + items.length,
    0
  );

  if (!query && isActive && label) {
    return (
      <Box align="center" justify="center" padding="xl">
        <AText breed="BU" size="l" intent="color_1">
          {label}
        </AText>
      </Box>
    );
  }

  if (resultsLength) {
    return (
      <>
        {results.map(({ items = [], title }) => {
          if (items.length) {
            return (
              <List
                key={title}
                items={
                  items as unknown as {
                    [key: string]: unknown;
                    eventId: string;
                    title: string;
                  }[]
                }
                title={title}
                query={query}
                onSelect={(item: {
                  [key: string]: unknown;
                  eventId: string;
                }) => {
                  onSelect(item as unknown as Item);
                }}
              />
            );
          }
          return null;
        })}
      </>
    );
  }

  return <Empty text="Not found text" />;
};

const DefaultComponent: FC = () => {
  const [query, setQuery] = useState('title 1');

  return (
    <Box style={{ height: 300 }}>
      <Search
        query={query}
        setQuery={setQuery}
        result={
          <Result
            results={[
              {
                items: getFilteredItems(searchItems, query),
                title: ''
              }
            ]}
            query=""
          />
        }
      />
    </Box>
  );
};

const WithAutofocusComponent: FC = () => {
  const [query, setQuery] = useState('');

  return (
    <Box style={{ height: 300 }}>
      <Search
        query={query}
        setQuery={setQuery}
        isAutofocus={true}
        minQueryLength={0}
        result={
          <Result
            results={[
              {
                items: getFilteredItems(searchItems, query),
                title: ''
              }
            ]}
            label="Autofocus"
            query=""
          />
        }
      />
    </Box>
  );
};

const OnSelectComponent: FC = () => {
  const [query, setQuery] = useState('');
  const handleSelect = (item: Item) => {
    // eslint-disable-next-line no-alert
    alert(`Selected item: ${item.title}`);
  };

  return (
    <Box style={{ height: 300 }}>
      <Search
        query={query}
        setQuery={setQuery}
        onSelect={(value: string) => {
          const item = getFilteredItems(searchItems, query).find(
            (i: Item) => i.title === value
          );
          if (item) {
            handleSelect(item);
          }
        }}
        result={
          <Result
            results={[
              {
                items: getFilteredItems(searchItems, query),
                title: ''
              }
            ]}
            query={query}
          />
        }
      />
    </Box>
  );
};

const ExpandableComponent: FC = () => {
  const [query, setQuery] = useState('');

  return (
    <Box style={{ height: 300 }}>
      <Search
        query={query}
        setQuery={setQuery}
        isExpandable={true}
        result={
          <Result
            results={[
              {
                items: getFilteredItems(searchItems, query),
                title: ''
              }
            ]}
            query=""
          />
        }
      />
    </Box>
  );
};

const ListWithTitleComponent: FC = () => {
  const [query, setQuery] = useState('tit');

  return (
    <Box style={{ height: 300 }}>
      <Search
        query={query}
        setQuery={setQuery}
        result={
          <Result
            results={[
              {
                items: getFilteredItems(searchItems, query),
                title: 'List Title'
              }
            ]}
            query=""
          />
        }
      />
    </Box>
  );
};

const ListWithIconsComponent: FC = () => {
  const [query, setQuery] = useState('tit');

  return (
    <Box style={{ height: 300 }}>
      <Search
        query={query}
        setQuery={setQuery}
        result={
          <Result
            results={[
              {
                items: getFilteredItems(searchItemsWithIcons, query),
                title: 'List With Icons'
              }
            ]}
            query=""
          />
        }
      />
    </Box>
  );
};

const WithMultipleListComponent: FC = () => {
  const [query, setQuery] = useState('');

  return (
    <Box style={{ height: 300 }}>
      <Search
        query={query}
        setQuery={setQuery}
        result={
          <Result
            results={[
              {
                items: getFilteredItems(searchItems, query),
                title: 'First List'
              },
              {
                items: getFilteredItems(searchItemsWithIcons, query),
                title: 'Second List'
              }
            ]}
            query=""
          />
        }
      />
    </Box>
  );
};

export const Default: Story = {
  render: () => <DefaultComponent />
};

export const WithAutofocus: Story = {
  render: () => <WithAutofocusComponent />
};

export const OnSelect: Story = {
  render: () => <OnSelectComponent />
};

export const Expandable: Story = {
  render: () => <ExpandableComponent />
};

export const ListWithTitle: Story = {
  render: () => <ListWithTitleComponent />
};

export const ListWithIcons: Story = {
  render: () => <ListWithIconsComponent />
};

export const WithMultipleList: Story = {
  render: () => <WithMultipleListComponent />
};
