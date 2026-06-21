import { modifyByResultTypeData, modifyTotalData } from './modifiers';

describe('score setScore modifiers: ', () => {
  describe('modifyByResultTypeData: ', () => {
    it('should modify the value when resultTypeId, scopeId, and playerNumber are found', () => {
      const initialData = [
        {
          resultTypeId: 1,
          resultTypeData: [
            {
              scopeId: 10,
              scopeData: [
                { number: 1, value: 5 },
                { number: 2, value: 10 }
              ]
            }
          ]
        }
      ];
      const result = modifyByResultTypeData(initialData, 1, 10, 1, 5);
      expect(result).toEqual([
        {
          resultTypeId: 1,
          resultTypeData: [
            {
              scopeId: 10,
              scopeData: [
                { number: 1, value: 10 },
                { number: 2, value: 10 }
              ]
            }
          ]
        }
      ]);
    });

    it('should add a new playerNumber entry if playerNumber is not found', () => {
      const initialData = [
        {
          resultTypeId: 1,
          resultTypeData: [
            {
              scopeId: 10,
              scopeData: [{ number: 1, value: 5 }]
            }
          ]
        }
      ];
      const result = modifyByResultTypeData(initialData, 1, 10, 1, 10);

      expect(result).toEqual([
        {
          resultTypeId: 1,
          resultTypeData: [
            {
              scopeId: 10,
              scopeData: [{ number: 1, value: 15 }]
            }
          ]
        }
      ]);
    });

    it('should add a new scopeId entry if scopeId is not found', () => {
      const initialData = [
        {
          resultTypeId: 1,
          resultTypeData: [
            {
              scopeId: 10,
              scopeData: [{ number: 1, value: 5 }]
            }
          ]
        }
      ];
      const result = modifyByResultTypeData(initialData, 1, 20, 1, 10);
      expect(result).toEqual([
        {
          resultTypeId: 1,
          resultTypeData: [
            {
              scopeId: 10,
              scopeData: [{ number: 1, value: 5 }]
            },
            {
              scopeId: 20,
              scopeData: [
                { number: 1, value: 10 },
                { number: 2, value: 0 }
              ]
            }
          ]
        }
      ]);
    });

    it('should add a new resultTypeId entry if resultTypeId is not found', () => {
      const initialData = [
        {
          resultTypeId: 1,
          resultTypeData: [
            {
              scopeId: 10,
              scopeData: [{ number: 1, value: 5 }]
            }
          ]
        }
      ];
      const result = modifyByResultTypeData(initialData, 2, 10, 1, 10);
      expect(result).toEqual([
        {
          resultTypeId: 1,
          resultTypeData: [
            {
              scopeId: 10,
              scopeData: [{ number: 1, value: 5 }]
            }
          ]
        },
        {
          resultTypeId: 2,
          resultTypeData: [
            {
              scopeId: 10,
              scopeData: [
                { number: 1, value: 10 },
                { number: 2, value: 0 }
              ]
            }
          ]
        }
      ]);
    });
  });

  describe('modifyTotalData modifiers: ', () => {
    it('should modify the value when scopeId and playerNumber are found', () => {
      const initialData = [
        { scopeId: 10, scopeData: [{ number: 1, value: 5 }] },
        { scopeId: 20, scopeData: [{ number: 1, value: 10 }] }
      ];
      const result = modifyTotalData(initialData, 10, 1, 5);
      expect(result).toEqual([
        { scopeId: 10, scopeData: [{ number: 1, value: 10 }] },
        { scopeId: 20, scopeData: [{ number: 1, value: 10 }] }
      ]);
    });

    it('should add a new playerNumber entry', () => {
      const initialData = [
        {
          scopeId: 10,
          scopeData: [
            { number: 1, value: 5 },
            { number: 2, value: 0 }
          ]
        }
      ];
      const result = modifyTotalData(initialData, 10, 2, 10);
      expect(result).toEqual([
        {
          scopeId: 10,
          scopeData: [
            { number: 1, value: 5 },
            { number: 2, value: 10 }
          ]
        }
      ]);
    });

    it('should add a new scopeId entry', () => {
      const initialData = [
        { scopeId: 10, scopeData: [{ number: 1, value: 5 }] },
        { scopeId: 20, scopeData: [{ number: 1, value: 0 }] }
      ];
      const result = modifyTotalData(initialData, 20, 1, 10);
      expect(result).toEqual([
        { scopeId: 10, scopeData: [{ number: 1, value: 5 }] },
        { scopeId: 20, scopeData: [{ number: 1, value: 10 }] }
      ]);
    });

    // it('should handle multiple modifications correctly', () => {
    //   const initialData = [
    //     { scopeId: 10, scopeData: [{ number: 1, value: 5 }] },
    //     { scopeId: 20, scopeData: [{ number: 1, value: 10 }] }
    //   ];
    //   let result = modifyTotalData(initialData, 10, 1, 2);
    //   result = modifyTotalData(result, 20, 1, -5);
    //
    //   expect(result).toEqual([
    //     { scopeId: 10, scopeData: [{ number: 1, value: 7 }] },
    //     { scopeId: 20, scopeData: [{ number: 1, value: 5 }] }
    //   ]);
    // });

    it('should not modify the original data array', () => {
      const initialData = [
        { scopeId: 10, scopeData: [{ number: 1, value: 5 }] }
      ];
      const result = modifyTotalData(initialData, 10, 1, 5);
      expect(result).not.toBe(initialData);
    });
  });
});
