import {Dimensions, PixelRatio} from 'react-native';

const s = Dimensions.get('screen');

export const screen = {
  w: s.width,
  h: s.height,
};
// export const fontPixel = size => {
//   return size / PixelRatio.getFontScale();
// };

const widthBaseScale = screen.w / 414;
const heightBaseScale = screen.h / 896;

function normalize(size, based = 'width') {
  const newSize =
    based === 'height' ? size * heightBaseScale : size * widthBaseScale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
}

export const widthPixel = size => normalize(size, 'width');
export const heightPixel = size => normalize(size, 'height');
export const fontPixel = size => heightPixel(size);

export function addThousandSeparator(number: number): string {
  return number.toLocaleString('en-IN');
}

/**
 *
 * @param params tag and content
 * @param newSection is the logged different from above console log
 */
export function consoleDebug(
  params: {
    /**
     * @description commonly use the page / component name. combined it with custom label
     * @example 'Dashboard | CLICKED_PUSH_NOTIF_DATA | payload'
     */
    tag: string;
    /**
     *
     * @description the content that need to be logged
     */
    content?: any;
  } = {
    tag: '',
    content: '',
  },
  newSection = true,
) {
  if (__DEV__) {
    if (newSection) {
      console.log('--------------------------');
    } else {
      console.log('\n');
    }

    if (params.content instanceof Error) {
      console.log(params.tag, params?.content ?? '');
    } else if (params.content && typeof params.content === 'object') {
      console.log(params.tag);
      Object.keys(params.content).forEach(item => {
        console.log(item, params.content ? params.content[item] : '');
      });
    } else {
      console.log(params.tag, params?.content ?? '');
    }

    console.log('--------------------------');
  }
}
