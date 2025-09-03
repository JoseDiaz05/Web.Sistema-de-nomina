import { src, dest, watch, series } from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import gulpTypescript from 'gulp-typescript';

const sass = gulpSass(dartSass);
const tsProject = gulpTypescript.createProject('tsconfig.json');



export function buildTs() {
  return tsProject.src()
    .pipe(tsProject())
    .js.pipe(dest('dist/js'));
}



export function css (done){
    src('src/scss/**/*.scss', {sourcemaps: true})
    .pipe( sass({includePaths: ['src/SCSS']}).on('error', sass.logError) )
    .pipe( dest('dist/css'), {sourcemaps:true} )
        done()
    }

    export function dev (done){
    watch('src/scss/**/*.scss', css)
   watch('src/ts/**/*.ts', buildTs)
   done()

    }
    export default series(buildTs, css, dev)