import {h, m, s} from 'hastscript'
import type {Root} from 'hast'
import {expectType} from 'tsd'

expectType<Root>(h())
expectType<Root>(m())
expectType<Root>(s())
