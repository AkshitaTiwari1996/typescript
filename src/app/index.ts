import express from 'express'
import type{Application} from 'express'

export function createServerApplication(){
    const app = express()
    return app
}